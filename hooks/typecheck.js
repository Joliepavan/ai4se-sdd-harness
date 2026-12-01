const { existsSync, readFileSync } = require("node:fs");
const { join } = require("node:path");
const { spawnSync } = require("node:child_process");

const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const packagePath = join(projectDir, "package.json");

function hasTypecheckScript() {
  if (!existsSync(packagePath)) return false;
  try {
    return Boolean(JSON.parse(readFileSync(packagePath, "utf8")).scripts?.typecheck);
  } catch {
    return false;
  }
}

if (hasTypecheckScript()) {
  const result = spawnSync("npm run typecheck --silent", { cwd: projectDir, shell: true, encoding: "utf8" });
  if (result.status !== 0) {
    process.stderr.write(`${result.stdout || ""}${result.stderr || ""}`);
    process.exit(2);
  }
}
