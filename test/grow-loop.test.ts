import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it, mock } from "node:test";
import growLoopExtension, {
  buildGrowLoopPrompt,
  formatGrowLoopTelegramValue,
} from "../index.ts";

const COUNTDOWN_TICK_MS = 5;

function createHarness(options: { idle?: boolean; pending?: boolean } = {}) {
  const state = {
    idle: options.idle ?? true,
    pending: options.pending ?? false,
  };
  const handlers = new Map<string, Function>();
  let tool: any;
  const sent: Array<{ content: string; options?: unknown }> = [];
  const statuses: Array<{ key: string; text: string | undefined }> = [];
  let telegramProvider: (() => { label: string; value: string } | undefined) | undefined;
  const pi = {
    on(event: string, handler: Function) {
      handlers.set(event, handler);
    },
    registerTool(definition: any) {
      tool = definition;
    },
    sendUserMessage(content: string, sendOptions?: unknown) {
      sent.push({ content, options: sendOptions });
    },
  };
  const ctx = {
    ui: {
      theme: {
        fg(_name: string, text: string) {
          return text;
        },
      },
      setStatus(key: string, text: string | undefined) {
        statuses.push({ key, text });
      },
    },
    isIdle() {
      return state.idle;
    },
    hasPendingMessages() {
      return state.pending;
    },
  };
  growLoopExtension(pi as any, {
    followUpDelayMs: 10,
    countdownTickMs: COUNTDOWN_TICK_MS,
    registerTelegramStatusLine: (provider) => {
      telegramProvider = provider;
      return () => {
        telegramProvider = undefined;
      };
    },
  });
  const latestStatus = () => statuses.at(-1)?.text;
  const executeTool = (id = "tool", params: { after_seconds?: number } = {}) =>
    tool.execute(id, params, undefined, undefined, ctx);
  const input = (text: string, source = "interactive") =>
    handlers.get("input")?.({ source, text }, ctx);
  const shutdown = () => handlers.get("session_shutdown")?.();
  const agentEnd = () => handlers.get("agent_end")?.({}, ctx);
  const agentSettled = () => handlers.get("agent_settled")?.({}, ctx);
  const assertNoPromptSent = () => assert.equal(sent.length, 0);
  return {
    handlers,
    tool,
    sent,
    statuses,
    ctx,
    state,
    latestStatus,
    telegramStatus: () => telegramProvider?.(),
    telegramRegistered: () => telegramProvider !== undefined,
    executeTool,
    input,
    shutdown,
    agentEnd,
    agentSettled,
    assertNoPromptSent,
  };
}

// Step through polling boundaries so timeouts use their actual countdown start.
function advance(ms: number) {
  for (let elapsed = 0; elapsed < ms; elapsed += COUNTDOWN_TICK_MS) {
    mock.timers.tick(Math.min(COUNTDOWN_TICK_MS, ms - elapsed));
  }
}

beforeEach(() => {
  mock.timers.enable({ apis: ["Date", "setTimeout", "setInterval"], now: 0 });
});

afterEach(() => {
  mock.restoreAll();
  mock.timers.reset();
});

describe("grow-loop helpers", () => {
  it("builds the compact loop prompt", () => {
    assert.equal(buildGrowLoopPrompt(), "while true | grow loop");
  });
  it("formats one invariant Telegram loop value across phases", () => {
    assert.equal(
      formatGrowLoopTelegramValue({ iteration: 3, state: "waiting" }),
      "∞3",
    );
    assert.equal(
      formatGrowLoopTelegramValue({
        iteration: 3,
        state: "countdown",
        remainingSeconds: 2.44,
      }),
      "∞3",
    );
    assert.equal(
      formatGrowLoopTelegramValue({ iteration: 3, state: "running" }),
      "∞3",
    );
  });
});

describe("grow_loop tool runtime", () => {
  it("constrains after_seconds from the interrupt minimum through one hour", () => {
    const harness = createHarness();
    const schema = harness.tool.parameters.properties.after_seconds;
    assert.equal(schema.minimum, 3);
    assert.equal(schema.maximum, 3600);
    assert.equal(schema.default, 3);
    assert.equal(
      harness.tool.promptGuidelines.some((guideline: string) =>
        guideline.includes("reassess after each wake"),
      ),
      true,
    );
  });
  it("uses the default grace delay when after_seconds is omitted", async () => {
    const harness = createHarness({ idle: true });
    const result = await harness.executeTool();
    assert.equal(result.details.iteration, 1);
    assert.equal(result.details.delayMs, 10);
    advance(25);
    assert.deepEqual(harness.sent, [
      { content: "while true | grow loop", options: undefined },
    ]);
    assert.equal(harness.latestStatus(), "grow-loop ∞1");
  });
  it("delays continuation by the requested after_seconds", async () => {
    const harness = createHarness({ idle: true });
    const result = await harness.executeTool("tool", { after_seconds: 3 });
    assert.equal(result.details.delayMs, 3000);
    advance(25);
    harness.assertNoPromptSent();
    await harness.shutdown();
  });
  it("round-trips a delivered loop prompt through host hooks before the next schedule", async () => {
    const harness = createHarness({ idle: true });
    const first = await harness.executeTool("first");
    assert.equal(first.details.iteration, 1);
    advance(25);
    const delivered = harness.sent.at(-1);
    assert.deepEqual(delivered, {
      content: "while true | grow loop",
      options: undefined,
    });
    const inputResult = await harness.handlers.get("input")?.(
      { source: "extension", text: delivered?.content },
      harness.ctx,
    );
    assert.deepEqual(inputResult, { action: "continue" });
    const second = await harness.executeTool("second");
    assert.equal(second.details.iteration, 2);
    advance(25);
    assert.equal(harness.sent.length, 2);
    assert.equal(harness.latestStatus(), "grow-loop ∞2");
  });
  it("defers the grace countdown while user messages are pending", async () => {
    const harness = createHarness({ pending: true });
    await harness.executeTool();
    advance(25);
    harness.assertNoPromptSent();
    assert.equal(harness.latestStatus(), "grow-loop ∞1");
    harness.state.pending = false;
    advance(25);
    assert.deepEqual(harness.sent, [
      { content: "while true | grow loop", options: undefined },
    ]);
  });
  it("waits for the session to become idle before starting the grace countdown", async () => {
    const harness = createHarness({ idle: false });
    await harness.executeTool();
    advance(25);
    harness.assertNoPromptSent();
    assert.equal(harness.latestStatus(), "grow-loop ∞1");
    harness.state.idle = true;
    advance(25);
    assert.deepEqual(harness.sent, [
      { content: "while true | grow loop", options: undefined },
    ]);
  });
  it("reschedules within one turn without incrementing the iteration", async () => {
    const harness = createHarness({ idle: true });
    await harness.executeTool("first");
    const second = await harness.executeTool("second");
    assert.equal(second.details.iteration, 1);
    assert.equal(
      second.content[0].text,
      "\nTool grow_loop was already called this turn. Iteration #1 remains scheduled; delay updated to 0.01s",
    );
    advance(25);
    assert.equal(harness.sent.length, 1);
    assert.equal(harness.latestStatus(), "grow-loop ∞1");
  });
  it("user input clears pending work and hides status without blocking the tool", async () => {
    for (const prompt of [
      "stop",
      "What changed?",
      "pause please",
      "cancel loop",
    ]) {
      const harness = createHarness({ idle: true });
      await harness.executeTool();
      await harness.input(prompt);
      advance(25);
      harness.assertNoPromptSent();
      assert.equal(harness.latestStatus(), undefined);
      const next = await harness.executeTool();
      assert.equal(next.details.iteration, 2);
    }
  });
  it("extension-injected operator input cancels pending scheduling", async () => {
    const harness = createHarness({ idle: true });
    await harness.executeTool();
    await harness.input("stop from bridge", "extension");
    advance(25);
    harness.assertNoPromptSent();
    assert.equal(harness.latestStatus(), undefined);
  });
  it("exempts only the expected own prompt from extension-input cancellation", async () => {
    const harness = createHarness({ idle: true });
    await harness.executeTool();
    advance(25);
    assert.equal(harness.sent.length, 1);
    await harness.input(buildGrowLoopPrompt(), "extension");
    assert.equal(harness.latestStatus(), "grow-loop ∞1");
    await harness.input("What changed through the bridge?", "extension");
    assert.equal(harness.latestStatus(), undefined);
  });
  it("returns to deferred waiting if the session becomes busy during the grace countdown", async () => {
    const harness = createHarness({ idle: true });
    await harness.executeTool();
    advance(8);
    harness.state.idle = false;
    advance(25);
    harness.assertNoPromptSent();
    assert.equal(harness.latestStatus(), "grow-loop ∞1");
    harness.state.idle = true;
    advance(25);
    assert.deepEqual(harness.sent, [
      { content: "while true | grow loop", options: undefined },
    ]);
  });
  for (const blocker of ["busy", "pending"] as const) {
    it(`restarts the full grace window after a transient ${blocker} state`, async () => {
      const harness = createHarness();
      await harness.executeTool("tool", { after_seconds: 3 });
      advance(5);
      advance(1000);
      if (blocker === "busy") harness.state.idle = false;
      else harness.state.pending = true;
      advance(5);
      assert.equal(harness.latestStatus(), "grow-loop ∞1");
      harness.assertNoPromptSent();
      advance(1000);
      harness.state.idle = true;
      harness.state.pending = false;
      advance(5);
      assert.equal(harness.latestStatus(), "grow-loop 3.0s");
      advance(990);
      harness.assertNoPromptSent();
      advance(2009);
      harness.assertNoPromptSent();
      advance(1);
      assert.deepEqual(harness.sent, [
        { content: "while true | grow loop", options: undefined },
      ]);
      assert.equal(harness.latestStatus(), "grow-loop ∞1");
      advance(10000);
      assert.equal(harness.sent.length, 1);
      await harness.shutdown();
    });
  }
  it("user input cancels an already-created grace timeout and hides status", async () => {
    for (const prompt of ["stop", "pause grow loop", "What changed?"]) {
      const harness = createHarness({ idle: true });
      await harness.executeTool();
      advance(8);
      await harness.input(prompt);
      advance(25);
      harness.assertNoPromptSent();
      assert.equal(harness.latestStatus(), undefined);
    }
  });
  it("repeated scheduling cancels an already-created grace timeout without incrementing", async () => {
    const harness = createHarness({ idle: true });
    await harness.executeTool("first");
    advance(8);
    const second = await harness.executeTool("second");
    assert.equal(second.details.iteration, 1);
    advance(25);
    assert.deepEqual(harness.sent, [
      { content: "while true | grow loop", options: undefined },
    ]);
    assert.equal(harness.latestStatus(), "grow-loop ∞1");
  });
  it("session shutdown cancels an already-created grace timeout and clears status", async () => {
    const harness = createHarness({ idle: true });
    await harness.executeTool();
    advance(8);
    await harness.shutdown();
    advance(25);
    harness.assertNoPromptSent();
    assert.equal(harness.latestStatus(), undefined);
  });
  it("keeps active status through a low-level agent end and clears it once settled", async () => {
    const harness = createHarness({ idle: true });
    await harness.executeTool();
    advance(25);
    assert.equal(harness.sent.length, 1);
    assert.equal(harness.latestStatus(), "grow-loop ∞1");
    await harness.agentEnd();
    assert.equal(harness.latestStatus(), "grow-loop ∞1");
    await harness.agentSettled();
    assert.equal(harness.latestStatus(), undefined);
  });
  it("preserves deferred status when the settling iteration scheduled its successor", async () => {
    const harness = createHarness({ idle: true });
    await harness.executeTool("first");
    advance(25);
    assert.equal(harness.sent.length, 1);
    await harness.input(buildGrowLoopPrompt(), "extension");
    harness.state.idle = false;
    await harness.executeTool("second");
    await harness.agentSettled();
    assert.equal(harness.latestStatus(), "grow-loop ∞2");
    await harness.shutdown();
  });
  it("clears pending grace-delay work and visible status on session shutdown", async () => {
    const harness = createHarness({ idle: true });
    await harness.executeTool();
    await harness.shutdown();
    advance(25);
    harness.assertNoPromptSent();
    assert.equal(harness.latestStatus(), undefined);
  });
  it("mirrors the loop iteration until settle", async () => {
    const harness = createHarness({ idle: false });
    assert.equal(harness.telegramStatus(), undefined);
    await harness.executeTool();
    assert.deepEqual(harness.telegramStatus(), {
      label: "Grow Loop",
      value: "∞1",
    });
    harness.state.idle = true;
    advance(25);
    assert.equal(harness.sent.length, 1);
    assert.deepEqual(harness.telegramStatus(), {
      label: "Grow Loop",
      value: "∞1",
    });
    await harness.agentSettled();
    assert.equal(harness.telegramStatus(), undefined);
    await harness.shutdown();
  });
  it("hides Telegram progress on user input and disposes on shutdown", async () => {
    const harness = createHarness({ idle: true });
    assert.equal(harness.telegramRegistered(), true);
    await harness.executeTool();
    await harness.input("stop");
    assert.equal(harness.telegramStatus(), undefined);
    await harness.shutdown();
    assert.equal(harness.telegramRegistered(), false);
  });
});
