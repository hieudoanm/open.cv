# crates/ — open.cv Rust workspace

The Rust workspace behind the computer-vision toolkit — shared CV logic consumed
by the CLI.

Members of the root Cargo workspace. Clients (CLI, desktop, extensions, landing)
never reimplement shared logic — they consume these crates.

| Crate                           | Kind               | Purpose                                                          |
| ------------------------------- | ------------------ | ---------------------------------------------------------------- |
| [`open-cv-cli`](open-cv-cli/)   | binary (`open-cv`) | CLI to generate a resume from YAML to Markdown, HTML and PDF     |
| [`open-cv-core`](open-cv-core/) | library            | Core resume parsing, rendering and validation logic (CLI + WASM) |

## Layering

```
open-cv-cli ──▶ open-cv-core
```

`open-cv-core` owns the shared logic; consumers stay thin shells over it.

## Commands

```bash
cargo test --workspace
cargo clippy --workspace --all-targets -- -D warnings
cargo fmt --all -- --check
cargo run -p open-cv-cli    # run the CLI
```
