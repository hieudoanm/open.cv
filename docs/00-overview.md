# 00 — Overview

Product vision and scope for OpenCV.

- **What it is:** YAML→Markdown/HTML/PDF resume tooling — a Rust
  CLI/core (`open-cv`) plus a static Next.js site with a browser resume
  editor. Rust port of the Go implementation.
- **Why it exists:** keep a resume in version-controlled YAML, render it
  to any format, edit it in the browser, automate it via CLI/HTTP/MCP.
- **Surfaces:** `crates/open-cv-core` (pure, wasm32-compatible),
  `crates/open-cv-cli` (`open-cv` binary), `packages/landing`
  (`/`, `/editor`, `/downloads`, `/docs`), `scripts/`.
- **Scope boundary:** `open-cv-core` is pure (no clap, no I/O, no
  processes) so it compiles to `wasm32-unknown-unknown`; PDF shells out
  to `wkhtmltopdf`.
