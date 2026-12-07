// Writes test/hygiene-manifest.json so the hygiene test (which runs inside the Workers runtime and has no
// filesystem) can scan what this repository publishes: every text file of the working tree that git does
// not ignore, untracked ones included; keyed `HEAD:<path>`, the committed copy of each one whose committed
// text differs; and keyed `<sha>:<path>`, each file as every commit not yet on a remote left it, because a
// push publishes every commit in its range, not the working tree: a name added in one commit and removed in
// the next is still published.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const git = (...args) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
const scanned = (f) => f && /\.(md|ts|mjs|json|jsonc|toml|yml|sql|example|sh)$/.test(f) && !f.endsWith("hygiene-manifest.json") && !f.endsWith("package-lock.json") && !f.startsWith("test/fixtures");

const out = {};
// A tracked file deleted but not yet staged is still listed; it has no working copy left to read.
for (const f of git("ls-files", "--cached", "--others", "--exclude-standard").split("\n").filter(scanned)) {
  if (existsSync(f)) out[f] = readFileSync(f, "utf8");
}
const headHas = (f) => git("ls-tree", "--name-only", "HEAD", "--", f).trim() !== "";
for (const f of git("diff", "--name-only", "--no-renames", "HEAD").split("\n").filter(scanned)) {
  if (headHas(f)) out[`HEAD:${f}`] = git("show", `HEAD:${f}`);
}
for (const sha of git("rev-list", "HEAD", "--not", "--remotes").split("\n").filter(Boolean)) {
  // A file the commit deleted is not listed (`d`): it has no copy in that commit.
  for (const f of git("diff-tree", "--no-commit-id", "--name-only", "-r", "--no-renames", "--root", "--diff-filter=d", sha).split("\n").filter(scanned)) {
    out[`${sha.slice(0, 12)}:${f}`] = git("show", `${sha}:${f}`);
  }
}
writeFileSync("test/hygiene-manifest.json", JSON.stringify(out, null, 0));
console.log(`hygiene manifest: ${Object.keys(out).length} files`);
