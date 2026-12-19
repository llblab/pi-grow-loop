import assert from "node:assert/strict";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync } from "node:fs";
import { join, relative } from "node:path";

// Git installs need the same public paths as npm and downstream bundles.
const entry = join("pi-grow-loop", "index.js");
const files = dir => readdirSync(dir, { recursive: true, withFileTypes: true })
  .filter(item => !item.isDirectory())
  .map(item => relative(dir, join(item.parentPath, item.name))).sort();

if (process.argv.includes("--check")) {
  const expected = [entry, join("prompts", "looper.md"), ...files("skills").map(file => join("skills", file))];
  assert.deepEqual(files("dist"), expected, "File inventory differs; run npm run build");
  for (const file of expected) {
    const source = file === entry ? "index.js" : file;
    assert.ok(readFileSync(source).equals(readFileSync(join("dist", file))), `Stale dist/${file}; run npm run build`);
  }
} else {
  const stage = mkdtempSync(".dist-");
  const candidate = join(stage, "new");
  const previous = join(stage, "old");
  try {
    mkdirSync(join(candidate, "pi-grow-loop"), { recursive: true });
    cpSync("index.js", join(candidate, entry));
    cpSync("prompts", join(candidate, "prompts"), { recursive: true });
    cpSync("skills", join(candidate, "skills"), { recursive: true });
    if (existsSync("dist")) renameSync("dist", previous);
    renameSync(candidate, "dist");
  } catch (error) {
    if (existsSync(previous) && !existsSync("dist")) renameSync(previous, "dist");
    throw error;
  } finally {
    if (existsSync("dist") || !existsSync(previous)) rmSync(stage, { recursive: true, force: true });
  }
}
