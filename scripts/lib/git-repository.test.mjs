import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, test } from "node:test";
import { runOrThrow } from "./command.mjs";
import { GitRepository } from "./git-repository.mjs";

const scriptsDirectory = process.cwd();
const repositoryDirectory = mkdtempSync(join(tmpdir(), "git-repository-test-"));
const manifestPath = join(repositoryDirectory, "plugins", "demo", "orca-plugin.json");

function commitManifest(version) {
  writeFileSync(manifestPath, JSON.stringify({ version }));
  runOrThrow("git", ["add", "-A"]);
  runOrThrow("git", [
    "-c", "user.name=test",
    "-c", "user.email=test@example.invalid",
    "-c", "commit.gpgsign=false",
    "commit", "--quiet", "-m", version,
  ]);
  return runOrThrow("git", ["rev-parse", "HEAD"]);
}

before(() => {
  process.chdir(repositoryDirectory);
  runOrThrow("git", ["init", "--quiet"]);
  mkdirSync(join(repositoryDirectory, "plugins", "demo"), { recursive: true });
});

after(() => {
  process.chdir(scriptsDirectory);
  rmSync(repositoryDirectory, { recursive: true, force: true });
});

test("extracts a folder as it was at a commit, and nothing else", () => {
  const released = commitManifest("1.0.0");
  commitManifest("1.1.0");
  const checkout = mkdtempSync(join(tmpdir(), "git-repository-checkout-"));
  try {
    new GitRepository().extract(released, "plugins/demo", checkout);

    assert.deepEqual(readdirSync(checkout), ["plugins"]);
    const manifest = readFileSync(join(checkout, "plugins", "demo", "orca-plugin.json"), "utf8");
    assert.deepEqual(JSON.parse(manifest), { version: "1.0.0" });
  } finally {
    rmSync(checkout, { recursive: true, force: true });
  }
});
