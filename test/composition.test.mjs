import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../skills/', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const names = ['loop', 'while-true', 'grow', 'drying'];
const operators = new Set(['loop', 'while-true']);

test('nested repetition preserves selection and shares one continuation decision', () => {
  const worker = read('while-true/SKILL.md');
  const loop = read('loop/SKILL.md');
  assert.match(worker, /revalidate that same outcome instead of selecting other work/);
  assert.match(worker, /only an explicit outer repetition can reopen task selection/);
  assert.match(loop, /repeat only the selected outcome, then stop/);
  assert.match(loop, /both scopes and the active level in one checkpoint/);
  assert.match(loop, /after verified local completion.*fresh selection/);
  assert.match(loop, /Never treat a stall, blocker or user stop as completion/);
});

test('strategic drying challenges the route without taking over execution', () => {
  const [, header, body] = read('drying/SKILL.md').split(/^---$/m);
  assert.match(header, /strategic reflection/);
  assert.match(body, /starting today.*same route/i);
  assert.match(body, /decision.*another measurement/i);
  assert.match(body, /goal.*mandatory gates.*owner approval/i);
  assert.match(body, /plan-only.*verified/i);
  const worker = read('while-true/SKILL.md');
  assert.match(worker, /before selecting planned work.*route/i);
  assert.match(worker, /same owner across passes/);
});

test('portable entrypoints expose their roles and resolve their own references', () => {
  for (const name of names) {
    const path = `${name}/SKILL.md`;
    const body = read(path);
    const [, header, instructions] = body.split(/^---$/m);
    assert.equal(header.match(/^name: (.*)$/m)?.[1], name);
    assert.equal(/^meta: true$/m.test(header), operators.has(name));
    const description = header.split('description: >')[1].trim().replace(/\s+/g, ' ');
    assert.ok(description.length <= 1024 && description.length > 0);
    assert.equal(description.startsWith('Meta-skill'), operators.has(name));
    assert.doesNotMatch(body, /\b(?:pi-actors|grow_loop|actors_spawn|actors_tool_register|notify)\b|\/home\//i);
    for (const [, ref] of instructions.matchAll(/\]\(([^)]+)\)/g)) {
      assert.match(ref, /^references\/[\w-]+\.md$/);
      assert.ok(read(`${name}/${ref}`).trim(), ref);
    }
  }
});

test('operator contracts separate a bounded pass from an optional visible successor', () => {
  const loop = read('loop/SKILL.md');
  assert.match(loop, /deferred self-prompt.*same session.*cancel/);
  assert.match(loop, /at most one successor/);
  assert.match(loop, /optional correction.*when to reconsider/);
  assert.match(loop, /correction alone never justifies another pass/);
  assert.match(loop, /recheck it against current evidence and intent.*not authority/);
  assert.match(loop, /unavailable.*resumable checkpoint/);
  assert.match(loop, /delivery is unknown; do not retry/);
  assert.match(loop, /cannot be recovered, stop/);
  assert.match(loop, /user stop overrides/);
  const worker = read('while-true/SKILL.md');
  assert.match(worker, /Do not start a second cohort/);
  assert.match(worker, /Review-only stays read-only/);
  assert.match(worker, /standalone invocation never schedules/);
  assert.match(read('grow/SKILL.md'), /Remove each claimed essential participant/);
  assert.match(read('drying/SKILL.md'), /No-op is a valid winner/);
});
