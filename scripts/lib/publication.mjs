import { existsSync } from "node:fs";
import { CatalogAssets } from "./catalog-assets.mjs";
import { Catalog } from "./catalog.mjs";
import { PluginFolderCheck } from "./plugin-folder-check.mjs";
import { PullRequest } from "./pull-request.mjs";

const BYTES_GREETING = "📦 Special delivery: fresh bytes from the deep sea.";
const CATALOG_GREETING = "✅ Delivered. Signed, sealed, listed.";

export class Publication {
  #plugins;
  #source;
  #runKey;
  #sources;
  #repository;
  #api;
  #orca;

  constructor({ plugins, source, runKey, sources, repository, api, orca }) {
    this.#plugins = plugins;
    this.#source = source;
    this.#runKey = runKey;
    this.#sources = sources;
    this.#repository = repository;
    this.#api = api;
    this.#orca = orca;
  }

  async run() {
    this.#refuseUnpublishable();
    await this.#publishBytes();
    await this.#listInCatalog();
    console.log(`published ${this.#labels()}`);
  }

  dryRun() {
    this.#refuseUnpublishable();
    console.log(`dry run, nothing published: ${this.#labels()}`);
    for (const { branch, title, body } of [
      this.#bytesProposal(),
      this.#catalogProposal(),
    ]) {
      console.log(`\nwould open and merge ${branch}\n${title}\n\n${body}`);
    }
  }

  #refuseUnpublishable() {
    const catalog = Catalog.read();
    const pluginFolderCheck = new PluginFolderCheck(this.#orca);
    for (const plugin of this.#plugins) {
      this.#sources.refuseUnlessFrom(plugin.id, this.#source.repository);
      pluginFolderCheck.refuseInvalid(plugin.folder);
      catalog.refuseListed(plugin);
    }
  }

  // The listed releases' images move to assets/ first, as the new bytes replace their files.
  async #publishBytes() {
    this.#repository.checkOutLatestMain();
    const catalog = Catalog.read();
    for (const plugin of this.#plugins) {
      catalog.keepImages(plugin);
      plugin.placeInTarget(this.#source);
    }
    catalog.write();
    this.#repository.stage("plugins/");
    this.#stageCatalog(catalog);
    if (!this.#repository.hasStagedChanges()) {
      console.log(
        `plugins/ on main holds these bytes already: ${this.#labels()}`,
      );
      return;
    }
    await this.#propose(this.#bytesProposal());
  }

  async #listInCatalog() {
    this.#repository.checkOutLatestMain();
    const catalog = Catalog.read();
    for (const plugin of this.#plugins) {
      catalog.list(plugin, this.#orca.releaseEntry(plugin.target));
      catalog.keepImages(plugin);
    }
    catalog.write();
    this.#stageCatalog(catalog);
    await this.#propose(this.#catalogProposal());
  }

  #stageCatalog(catalog) {
    this.#repository.stage(catalog.path);
    if (existsSync(CatalogAssets.DIRECTORY)) {
      this.#repository.stage(CatalogAssets.DIRECTORY);
    }
  }

  #bytesProposal() {
    return {
      branch: this.#branch("plugins"),
      title: `feat: publish plugins from ${this.#source.label}`,
      body: this.#describe(BYTES_GREETING),
    };
  }

  #catalogProposal() {
    return {
      branch: this.#branch("catalog"),
      title: `feat: list plugins from ${this.#source.label} in the catalog`,
      body: this.#describe(CATALOG_GREETING),
    };
  }

  #branch(change) {
    return `publish/${this.#source.shortCommit}-${this.#runKey}-${change}`;
  }

  async #propose({ branch, title, body }) {
    const head = await this.#api.createSignedCommit({
      parent: this.#repository.head(),
      message: `${title}\n\n${body}`,
      ...this.#repository.stagedChanges(),
    });
    await this.#api.createBranch(branch, head);
    const pullRequest = PullRequest.open({ branch, title, body });
    try {
      await pullRequest.waitForRequiredChecks();
      await pullRequest.squashMerge(head);
      console.log(`merged ${pullRequest.url}`);
    } catch (error) {
      pullRequest.close();
      throw new Error(`${pullRequest.url} closed: ${error.message}`);
    }
  }

  #describe(greeting) {
    const releases = this.#plugins.map(
      (plugin) =>
        `- ${plugin.label}${plugin.tag ? ` · \`${plugin.tag}\`` : ""}`,
    );
    return [
      greeting,
      releases.join("\n"),
      this.#source.originLines().join("\n"),
    ].join("\n\n");
  }

  #labels() {
    return this.#plugins.map((plugin) => plugin.label).join(", ");
  }
}
