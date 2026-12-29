import { spawn } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { JsonFile } from "./json-file.mjs";
import { runOrThrow } from "./command.mjs";

const SCRIPTS = resolve(import.meta.dirname, "..");
const ORIGIN = "https://github.com/example/catalog.git";
const RECORDING_GH = `#!/bin/sh
echo "$1 $2" >> "$GH_CALLS"
echo https://github.com/example/catalog/pull/1
`;
const ACCEPTING_ORCA = `#!/bin/sh
echo '{"ok":true,"result":{"entry":{"version":"1.1.0"}}}'
`;

// A catalog whose origin, GitHub API, gh and Orca are all local stand-ins that record writes.
export class PublishSandbox {
  #root = mkdtempSync(join(tmpdir(), "publish-sandbox-"));
  #checkout = join(this.#root, "checkout");
  #origin = join(this.#root, "origin.git");
  #ghCalls = join(this.#root, "gh-calls");
  #apiWrites = [];
  #api = createServer((request, response) => {
    if (request.method !== "GET") {
      this.#apiWrites.push(`${request.method} ${request.url}`);
    }
    request.resume();
    response.end(JSON.stringify({ sha: "abc", tree: { sha: "abc" } }));
  });

  static async create() {
    const sandbox = new PublishSandbox();
    sandbox.#createCatalog();
    sandbox.#createPlugin();
    sandbox.#createExecutable("bin/gh", RECORDING_GH);
    sandbox.#createExecutable("orca/resources/bin/orca-ide", ACCEPTING_ORCA);
    await new Promise((listening) =>
      sandbox.#api.listen(0, "127.0.0.1", listening),
    );
    return sandbox;
  }

  publish(args = [], { options = {}, env = {} } = {}) {
    const values = {
      "plugins-dir": join(this.#root, "built"),
      "source-repo": "example/source",
      "source-ref": "0123456789abcdef",
      ...options,
    };
    const optionArgs = Object.entries(values)
      .filter(([, value]) => value !== undefined)
      .flatMap(([name, value]) => [`--${name}`, value]);
    const script = spawn(
      process.execPath,
      ["scripts/publish-plugin.mjs", ...optionArgs, ...args],
      { cwd: this.#checkout, env: { ...this.#environment(), ...env } },
    );
    let output = "";
    script.stdout.on("data", (chunk) => (output += chunk));
    script.stderr.on("data", (chunk) => (output += chunk));
    return new Promise((resolved, rejected) => {
      script.on("error", rejected);
      script.on("close", (status) => resolved({ status, output }));
    });
  }

  changeManifest(change) {
    const file = new JsonFile(
      join(this.#root, "built", "demo", "plugin", "orca-plugin.json"),
    );
    file.write({ ...file.read(), ...change });
  }

  leaveUncommittedEdit() {
    writeFileSync(join(this.#checkout, "untracked.txt"), "mine");
    writeFileSync(join(this.#checkout, "README.md"), "edited");
  }

  get writes() {
    const ghCalls = existsSync(this.#ghCalls)
      ? readFileSync(this.#ghCalls, "utf8").trim().split("\n")
      : [];
    return [...this.#apiWrites, ...ghCalls];
  }

  get checkoutState() {
    return {
      head: this.#git("rev-parse", "HEAD"),
      branch: this.#git("rev-parse", "--abbrev-ref", "HEAD"),
      refs: this.#git("for-each-ref"),
      changes: this.#git("status", "--porcelain", "--untracked-files=all"),
      diff: this.#git("diff", "HEAD"),
      origin: runOrThrow("git", ["-C", this.#origin, "for-each-ref"]),
    };
  }

  async remove() {
    await new Promise((closed) => {
      this.#api.close(closed);
      this.#api.closeAllConnections();
    });
    rmSync(this.#root, { recursive: true, force: true });
  }

  #createCatalog() {
    mkdirSync(join(this.#checkout, "plugins"), { recursive: true });
    cpSync(SCRIPTS, join(this.#checkout, "scripts"), { recursive: true });
    this.#writeJson("checkout/sources.json", {
      plugins: { demo: { repository: "example/source" } },
    });
    this.#writeJson("checkout/orca-catalog.json", {
      plugins: [{ id: "miragon.demo", releases: [{ version: "1.0.0" }] }],
    });
    writeFileSync(join(this.#checkout, "README.md"), "catalog");
    runOrThrow("git", ["init", "--quiet", "--bare", this.#origin]);
    this.#git("init", "--quiet", "--initial-branch=main");
    this.#git("add", "-A");
    this.#git(
      "-c", "user.name=test",
      "-c", "user.email=test@example.invalid",
      "-c", "commit.gpgsign=false",
      "commit", "--quiet", "-m", "catalog",
    );
    this.#git("config", `url.${this.#origin}.insteadOf`, ORIGIN);
    this.#git("remote", "add", "origin", ORIGIN);
    this.#git("push", "--quiet", "origin", "main");
  }

  #createPlugin() {
    mkdirSync(join(this.#root, "built", "demo", "plugin"), { recursive: true });
    this.#writeJson("built/demo/plugin/orca-plugin.json", {
      id: "demo",
      version: "1.1.0",
      license: "MIT",
      publisher: "miragon",
      engines: { orca: ">=1.4.252" },
    });
    this.#writeJson("built/demo/release.json", {
      tag: "demo-v1.1.0",
      changelog: "First",
    });
  }

  #createExecutable(path, content) {
    const file = join(this.#root, path);
    mkdirSync(join(file, ".."), { recursive: true });
    writeFileSync(file, content, { mode: 0o755 });
  }

  #writeJson(path, value) {
    new JsonFile(join(this.#root, path)).write(value);
  }

  #environment() {
    return {
      PATH: `${join(this.#root, "bin")}:${process.env.PATH}`,
      GITHUB_API_URL: `http://127.0.0.1:${this.#api.address().port}`,
      GH_CALLS: this.#ghCalls,
      GH_TOKEN: "no-real-token",
      RUN_KEY: "7-1",
      ORCA_APP: join(this.#root, "orca"),
      ORCA_VERSION: "1.4.254",
    };
  }

  #git(...args) {
    return runOrThrow("git", ["-C", this.#checkout, ...args]);
  }
}
