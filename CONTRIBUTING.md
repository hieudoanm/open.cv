# Contributing to OpenCV

Thanks for contributing to OpenCV, a Rust CLI that renders a YAML/JSON
resume to Markdown, HTML, PDF, and serves it over MCP — plus a
static-export landing page.

## Repository layout

A Cargo workspace under `crates/` plus a pnpm workspace under `packages/`:

- `crates/open-cv-core` — pure resume logic, `wasm32`-compatible; also
  compiled to WASM for the landing page (`@open-cv/core`).
- `crates/open-cv-cli` — the `open-cv` binary (clap): `init`, `md`, `pdf`,
  `validate`, `serve`, `mcp`.
- `packages/landing` — Next.js static-export site → GitHub Pages.
- `scripts/` — installers and template converters.

## Setup

```bash
git clone https://github.com/hieudoanm/open.cv.git
cd open.cv
cargo build
pnpm install          # Node 26 + pnpm 12 (see package.json engines)
```

## Checks

```bash
cargo fmt --all -- --check
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace
pnpm typecheck && pnpm lint && pnpm build
```

Git hooks (installed by `pnpm install` via `prepare`): `.husky/pre-commit`
runs lint-staged (prettier + rustfmt) and `.husky/commit-msg` runs
commitlint — commits must follow Conventional Commits (`feat:`, `fix:`,
`docs:`, …).

## Conventions

- Keep resume logic in `open-cv-core`; the CLI and WASM exports are thin
  shells over it.
- Templates under `crates/open-cv-core/templates/` are generated — edit the
  Go sources and re-run `scripts/convert_templates.py`, never edit them by
  hand.
- PDF output shells out to `wkhtmltopdf`; keep that dependency optional.
- Update `README.md` and `AGENTS.md` when commands or structure change.

## License

By contributing, you agree that your contributions will be licensed under
the repository license in [`LICENSE`](LICENSE).
