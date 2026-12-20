# AGENTS.md — OpenCV

OpenCV is a Rust CLI/core for rendering YAML resumes to Markdown, HTML and PDF. It is a Rust port of the Go implementation in `hieudoanm.github.io/packages/app/headless/cv/languages/go`.

## Structure

- `crates/open-cv-core` — pure resume logic, `wasm32-unknown-unknown` compatible.
  Types (`types.rs`), YAML/JSON parsing + default resume (`load.rs`), Markdown
  rendering (`markdown.rs`), HTML template rendering via minijinja
  (`templates.rs` + `templates/` + `build.rs` embed), validation
  (`validate.rs`), description formatting (`description.rs`), WASM exports
  (`wasm.rs`).
- `crates/open-cv-cli` — `open-cv` binary (clap). Commands: `init`, `md`,
  `pdf`, `validate`, `serve` (axum), `mcp` (stdio JSON-RPC). PDF is produced
  by rendering HTML in core and shelling out to `wkhtmltopdf`.
- `scripts/` — `install.sh` (prebuilt release → cargo fallback),
  `install-local.sh` (local release build → `~/.local/bin`),
  `convert_templates.py` (regenerates `templates/` from the Go sources).
- `packages/landing` — consumes `open-cv-core` compiled to WASM via the
  `@open-cv/core` pnpm package (`crates/open-cv-core/pkg`).

## Commands

```bash
cargo build                 # builds the open-cv binary at target/debug/open-cv
cargo test --workspace      # unit tests
cargo fmt --all && cargo clippy --workspace --all-targets -- -D warnings
cargo build -p open-cv-core --target wasm32-unknown-unknown
make -C crates/open-cv-core build-wasm   # release wasm -> crates/open-cv-core/pkg (gitignored)
pnpm --filter @open-cv/core run build:wasm  # same, via pnpm
./scripts/install-local.sh  # release build of `open-cv` -> ~/.local/bin
```

JS workspace (pnpm — `packages/landing`):

```bash
pnpm install     # also installs husky hooks via the prepare script
pnpm lint && pnpm typecheck && pnpm build
```

Git hooks: `.husky/pre-commit` runs `pnpm exec lint-staged` (prettier for
web files, `rustfmt --edition 2021` for `.rs`); `.husky/commit-msg` runs
commitlint (Conventional Commits — see `commitlint.config.mjs`).
CI: `.github/workflows/ci.yaml` — Rust quality gate, release binaries on
master, landing build + GitHub Pages deploy.

## Conventions

- `open-cv-core` templates are generated; do not edit `templates/` by hand —
  edit the Go sources and re-run `scripts/convert_templates.py`.
- Template rendering is verified byte-identical to the Go implementation.
- `wkhtmltopdf` must be installed for `pdf`/`serve` PDF generation.

## Validation

`cargo fmt --all -- --check` + `cargo clippy --workspace --all-targets --
-D warnings` + `cargo test --workspace`; landing `pnpm lint`/`typecheck`/`build`.
