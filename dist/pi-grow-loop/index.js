import { existsSync, readdirSync, realpathSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { getAgentDir, SettingsManager } from "@earendil-works/pi-coding-agent";

const here = dirname(fileURLToPath(import.meta.url));
const root = realpathSync(existsSync(join(here, "package.json")) ? here : resolve(here, "../.."));

function sameCheckout(path) {
  try {
    return realpathSync(path) === root;
  } catch {
    return false; // Missing or broken sibling links do not identify this checkout.
  }
}

// Pi discovers immediate children, but import.meta.url may resolve their symlinks.
function autoExtension(base) {
  const dir = join(base, "extensions");
  if (dirname(root) === dir) return true;
  if (!existsSync(dir)) return false;
  return realpathSync(dir) === dirname(root) || readdirSync(dir, { withFileTypes: true })
    .some(entry => entry.isSymbolicLink() && sameCheckout(join(dir, entry.name)));
}

function managed(packages, base) {
  return packages?.some(pkg => {
    const source = (typeof pkg === "string" ? pkg : pkg.source).trim();
    return sameCheckout(source.startsWith("~/") ? join(homedir(), source.slice(2)) : resolve(base, source));
  });
}

export default function growLoop(pi) {
  pi.on("resources_discover", ({ cwd }, ctx) => {
    const agent = resolve(getAgentDir());
    const project = resolve(cwd, ".pi");
    const trusted = ctx.isProjectTrusted();
    if (!autoExtension(agent) && !(trusted && autoExtension(project))) return;

    // A configured package owns its filters even inside extensions/. Merged
    // settings lose the declaring directory and can hide global package entries.
    if (trusted && existsSync(join(project, "settings.json"))) {
      const settings = SettingsManager.create(cwd, agent, { projectTrusted: true });
      if (settings.drainErrors().length || managed(settings.getGlobalSettings().packages, agent)
        || managed(settings.getProjectSettings().packages, project)) return;
    } else if (managed(pi.getSettings().packages, agent)) return;

    const source = join(root, "skills");
    return { skillPaths: [existsSync(source) ? source : join(root, "dist", "skills")] };
  });
}
