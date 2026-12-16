import { spawnSync } from "node:child_process";

const COMMANDS_THE_SCRIPTS_RUN = new Set(["gh", "git", "tar"]);

export function run(command, args) {
  if (!COMMANDS_THE_SCRIPTS_RUN.has(command)) {
    throw new Error(`${command} is not a command the scripts run`);
  }
  const result = spawnSync(command, args, { encoding: "utf8" });
  const stdout = result.stdout ?? "";
  const stderr = result.stderr ?? "";
  return {
    ok: result.status === 0,
    stdout: stdout.trim(),
    output: `${stdout}${stderr}`.trim(),
  };
}

export function runOrThrow(command, args) {
  const result = run(command, args);
  if (!result.ok) {
    throw new Error(`${command} ${args.join(" ")}: ${result.output}`);
  }
  return result.stdout;
}
