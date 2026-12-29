import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { PublishSandbox } from "./lib/publish-sandbox.mjs";

let sandbox;

beforeEach(async () => {
  sandbox = await PublishSandbox.create();
});

afterEach(() => sandbox.remove());

test("a dry run writes nothing and prints both pull requests", async () => {
  sandbox.leaveUncommittedEdit();
  const before = sandbox.checkoutState;

  const { status, output } = await sandbox.publish(["--dry-run"]);

  assert.equal(status, 0, output);
  assert.deepEqual(sandbox.writes, []);
  assert.deepEqual(sandbox.checkoutState, before);
  assert.match(output, /dry run, nothing published: demo 1\.1\.0/);
  assert.match(output, /publish\/0123456789ab-7-1-plugins\nfeat: publish plugins from example\/source@0123456789ab\n/);
  assert.match(output, /publish\/0123456789ab-7-1-catalog\nfeat: list plugins from example\/source@0123456789ab in the catalog\n/);
});

test("without the switch it opens and merges both pull requests", async () => {
  const { status, output } = await sandbox.publish();

  assert.equal(status, 0, output);
  const branchesAndPullRequests = sandbox.writes.filter(
    (write) => write.endsWith("/git/refs") || write.startsWith("pr "),
  );
  assert.deepEqual(branchesAndPullRequests, [
    "POST /repos/example/catalog/git/refs",
    "POST /repos/example/catalog/git/refs",
    ...["pr create", "pr checks", "pr merge"],
    ...["pr create", "pr checks", "pr merge"],
  ]);
  assert.match(output, /published demo 1\.1\.0/);
});

const refusals = [
  { name: "a missing option", options: { "source-ref": undefined }, error: /--source-ref is required/ },
  { name: "an unknown option", args: ["--source-commit", "abc"], error: /Unknown option '--source-commit'/ },
  { name: "a missing GH_TOKEN", env: { GH_TOKEN: "" }, error: /GH_TOKEN is required/ },
  { name: "a missing RUN_KEY", env: { RUN_KEY: "" }, error: /RUN_KEY is required/ },
  { name: "a missing ORCA_APP", env: { ORCA_APP: "" }, error: /Set ORCA_APP and ORCA_VERSION/ },
  { name: "a missing plugins folder", options: { "plugins-dir": "nowhere" }, error: /ENOENT.*nowhere/ },
  { name: "a foreign source repository", options: { "source-repo": "example/other" }, error: /example\/other may not publish demo/ },
  { name: "a listed version", manifest: { version: "1.0.0" }, error: /miragon\.demo 1\.0\.0 is listed already/ },
  { name: "a plugin without a license", manifest: { license: "" }, error: /no SPDX "license"/ },
];

for (const { name, args = [], options, env, manifest = {}, error } of refusals) {
  test(`a dry run refuses ${name}`, async () => {
    sandbox.changeManifest(manifest);

    const { status, output } = await sandbox.publish(["--dry-run", ...args], { options, env });

    assert.notEqual(status, 0);
    assert.match(output, error);
    assert.deepEqual(sandbox.writes, []);
  });
}
