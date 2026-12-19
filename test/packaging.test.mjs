import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { cp, mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, sep } from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";

const sdk = process.env.PI_TEST_SDK
  ? pathToFileURL(process.env.PI_TEST_SDK).href
  : "@earendil-works/pi-coding-agent";
const all = ["drying", "grow", "loop", "while-true"];

// Exercise an actual offline npm install, not a second hand-built package layout.
function installArchive(temp) {
  const npm = (...args) => {
    const cli = process.env.npm_execpath;
    return execFileSync(cli ? process.execPath : "npm", cli ? [cli, ...args] : args, { encoding: "utf8" });
  };
  const [pack] = Object.values(JSON.parse(npm("pack", "--pack-destination", temp, "--json")));
  const manifest = JSON.parse(readFileSync("package.json", "utf8"));
  const lock = JSON.parse(readFileSync("package-lock.json", "utf8"));
  for (const record of [pack, lock, lock.packages[""]]) {
    assert.equal(record.name, manifest.name);
    assert.equal(record.version, manifest.version);
  }
  const notes = readFileSync("CHANGELOG.md", "utf8").split(/^## /m).slice(1);
  assert.ok(notes[0].startsWith(`${manifest.version}: `));
  assert.equal(notes.filter(note => note.startsWith(`${manifest.version}: `)).length, 1);
  assert.ok(notes[0].split("\n").slice(1).join("\n").trim());

  const files = pack.files.map(file => file.path).sort();
  assert.deepEqual(files.filter(path => path.endsWith("/SKILL.md")), all.map(name => `dist/skills/${name}/SKILL.md`));
  const expected = ["package.json", "README.md", "LICENSE", "CHANGELOG.md", "dist/pi-grow-loop/index.js", "dist/prompts/looper.md",
    ...readdirSync("skills", { recursive: true, withFileTypes: true })
      .filter(entry => entry.isFile())
      .map(entry => "dist/" + join(entry.parentPath, entry.name).split(sep).join("/"))];
  assert.deepEqual(files, expected.sort());
  npm("install", "--offline", "--prefix", temp, "--no-audit", "--no-fund", "--ignore-scripts",
    "--legacy-peer-deps", "--no-save", join(temp, pack.filename));
  const root = join(temp, "node_modules", manifest.name);
  const shipped = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
  assert.deepEqual(shipped.pi.extensions, ["./dist/pi-grow-loop/index.js"]);
  assert.deepEqual(shipped.pi.skills, ["./dist/skills"]);
  assert.deepEqual(shipped.pi.prompts, ["./dist/prompts/looper.md"]);
  for (const file of files) {
    if (file !== "package.json") assert.deepEqual(readFileSync(join(root, file)), readFileSync(file), file);
  }
  console.log(`${pack.id}: ${files.length} files, ${pack.size} bytes, ${pack.integrity}`);
  return root;
}

test("Pi session discovery without a scheduler or model call", async t => {
  const home = await mkdtemp(join(tmpdir(), "grow loop-"));
  const before = { HOME: process.env.HOME, PI_CODING_AGENT_DIR: process.env.PI_CODING_AGENT_DIR };
  t.after(async () => {
    for (const [k, v] of Object.entries(before)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
    await rm(home, { recursive: true, force: true });
  });
  const archive = installArchive(home);
  process.env.HOME = home;
  const { createAgentSession, DefaultResourceLoader, SessionManager, SettingsManager } = await import(sdk);

  async function check(label, {
    scope = "user", config = {}, projectConfig, expected = all, source = false,
    linked = false, trusted = true, bridge = true, prompt = scope === "managed" || Boolean(config.packages || (scope === "project" && projectConfig?.packages)),
  } = {}) {
    await t.test(label, async () => {
      const fixture = await mkdtemp(join(home, "case-"));
      const agentDir = join(fixture, "agent");
      const cwd = join(fixture, "project");
      const project = join(cwd, ".pi");
      process.env.PI_CODING_AGENT_DIR = agentDir;
      const base = scope === "project" ? project : agentDir;
      const path = join(base, scope === "managed" ? "packages" : "extensions", "gl");
      const location = linked ? join(fixture, "checkout") : path;
      await mkdir(project, { recursive: true });
      await mkdir(join(agentDir, "extensions"), { recursive: true });
      await mkdir(location, { recursive: true });
      for (const item of ["dist", "package.json", ...(source ? ["skills", "index.js"] : [])]) {
        await cp(join(source ? process.cwd() : archive, item), join(location, item), { recursive: true });
      }
      if (linked) await symlink(location, path, "junction");
      if (scope === "user" && projectConfig && "packages" in projectConfig) {
        const sibling = join(project, "extensions", "gl");
        await mkdir(sibling, { recursive: true });
        await writeFile(join(sibling, "package.json"), '{"pi":{"skills":[]}}');
      }
      await writeFile(join(agentDir, "settings.json"), JSON.stringify(config));
      if (projectConfig) await writeFile(join(project, "settings.json"), JSON.stringify(projectConfig));
      const settingsManager = SettingsManager.create(cwd, agentDir, { projectTrusted: trusted });
      const loader = new DefaultResourceLoader({ agentDir, cwd, settingsManager });
      await loader.reload();
      const { session } = await createAgentSession({
        cwd, agentDir, settingsManager, resourceLoader: loader,
        sessionManager: SessionManager.inMemory(cwd), tools: ["read"],
      });
      const errors = [];
      try {
        await session.bindExtensions({ onError: e => errors.push(e.message) });
        for (const phase of ["startup", "reload"]) {
          if (phase === "reload") await session.reload();
          const result = loader.getExtensions();
          assert.deepEqual(result.errors, []);
          assert.deepEqual(errors, []);
          const own = result.extensions.filter(ext => ext.path.endsWith(sep + join("pi-grow-loop", "index.js")));
          assert.equal(own.length, bridge ? 1 : 0);
          for (const ext of own) {
            assert.deepEqual([...ext.handlers.keys()], ["resources_discover"]);
            assert.equal(ext.tools.size + ext.commands.size, 0);
          }
          const templates = loader.getPrompts();
          assert.deepEqual(templates.diagnostics, []);
          assert.deepEqual(templates.prompts.map(p => p.name), prompt ? ["looper"] : [], phase);
          if (prompt) assert.equal(templates.prompts[0].content.trim(), "while-true(loop(grow + drying))\n\n$ARGUMENTS");
          const { skills, diagnostics } = loader.getSkills();
          assert.deepEqual(diagnostics, []);
          assert.deepEqual(skills.map(s => s.name).sort(), expected, phase);
          for (const name of all) {
            assert.equal(session.systemPrompt.split(`<name>${name}</name>`).length - 1,
              expected.includes(name) ? 1 : 0, name);
          }
          for (const skill of skills) {
            assert.equal(skill.filePath, join(location, source ? "skills" : "dist/skills", skill.name, "SKILL.md"));
          }
        }
      } finally {
        session.dispose();
      }
    });
  }

  const local = "./extensions/gl";
  const disabled = { packages: [{ source: local, skills: [] }] };
  await check("checkout uses source Skills", { source: true });
  await check("bare user extension");
  await check("linked checkout", { linked: true });
  await check("trusted project extension", { scope: "project" });
  await check("untrusted project stays disabled", { scope: "project", trusted: false, bridge: false, expected: [] });
  await check("global package excludes all", { config: disabled, expected: [] });
  await check("linked package excludes all", { config: disabled, linked: true, expected: [] });
  await check("project settings do not mask global filter", { config: disabled, projectConfig: { packages: [] }, expected: [] });
  await check("different package at same relative project path", { projectConfig: disabled });
  await check("project filter is relative to the project", { scope: "project", projectConfig: disabled, expected: [] });
  await check("partial filter on local package", {
    config: { packages: [{ source: local, skills: ["!dist/skills/grow/**"] }] },
    expected: ["drying", "loop", "while-true"],
  });
  await check("manifest only, extension disabled", {
    scope: "managed", config: { packages: [{ source: "./packages/gl", extensions: [] }] }, bridge: false,
  });
  await check("managed prompt exclusion preserves Skills", {
    scope: "managed", config: { packages: [{ source: "./packages/gl", prompts: [] }] }, prompt: false,
  });
  await check("managed installation", { scope: "managed", config: { packages: ["./packages/gl"] } });
  await check("managed package respects empty filter", {
    scope: "managed", config: { packages: [{ source: "./packages/gl", skills: [] }] }, expected: [],
  });
});
