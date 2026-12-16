import assert from "node:assert/strict";
import { test } from "node:test";
import { run, runOrThrow } from "./command.mjs";

test("runs git with its arguments", () => {
  assert.match(runOrThrow("git", ["--version"]), /^git version /);
});

test("refuses a shell", () => {
  assert.throws(
    () => run("sh", ["-c", "exit 0"]),
    /sh is not a command the scripts run/,
  );
});
