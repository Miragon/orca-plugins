# AGENTS.md

The catalog of the Miragon plugins for Orca. It holds built plugins, not their source.

Read `CONTRIBUTING.md` before you change how releases are published.

- **Change a plugin in its source repository**, which `sources.json` names. `plugins/`, `assets/` and `orca-catalog.json` change only through the pull requests of the release app.
- **Change by hand** only the mechanics: `.github/`, `scripts/`, `sources.json`, `.orca-version` and the docs.
- **Verify gate:** `node --test "scripts/**/*.test.mjs"`. CI also checks every plugin and the catalog with the Orca release pinned in `.orca-version`.
- **Released versions are immutable.** Each catalog entry pins a commit and a hash, and Orca refuses bytes that differ.
