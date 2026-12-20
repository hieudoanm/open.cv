# 04 — Architecture

- **`crates/open-cv-core`** — pure library: `types.rs` (`ResumeData` +
  sections, serde camelCase), `load.rs` (YAML/JSON parse +
  `DEFAULT_RESUME_YAML`), `markdown.rs`, `templates.rs` + `templates/`
  (64 minijinja templates embedded via `build.rs`), `validate.rs`,
  `description.rs`, `wasm.rs` (`#[wasm_bindgen]` exports).
- **`crates/open-cv-cli`** — thin clap binary: `init`, `md`, `pdf`,
  `validate`, `serve` (axum), `mcp` (stdio JSON-RPC). PDF renders HTML
  in core then shells to `wkhtmltopdf` (`pdf.rs`).
- **`packages/landing`** — Next.js static export; `/editor` uses
  `@open-cv/core` (WASM) for live preview + YAML/JSON (de)serialisation.
- **`scripts/convert_templates.py`** — regenerates `templates/` from the
  Go sources.

## Data flow

```
resume.yaml ──► open-cv-core (parse/validate/render)
                    │ md / html / pdf(wkhtmltopdf)
                    ▼
        CLI / HTTP API / MCP / WASM (@open-cv/core)
                    │
                    ▼
        landing /editor (browser, localStorage 'open-cv-data')
```

---

## Crates

| Crate          | Role                                            |
| -------------- | ----------------------------------------------- |
| `open-cv-core` | Pure resume logic; rlib + cdylib (wasm32-clean) |
| `open-cv-cli`  | Thin `open-cv` binary (clap + axum + mcp)       |

## `open-cv-core` modules

- `types.rs` — `ResumeData` + sections (serde camelCase).
- `load.rs` — YAML/JSON parse, `DEFAULT_RESUME_YAML`.
- `markdown.rs` — `to_markdown`.
- `templates.rs` + `templates/` + `build.rs` — 64 embedded minijinja
  templates; `list_templates()`/`render_html()`.
- `validate.rs` — fail-fast schema validation.
- `description.rs` — `{{description}}` helper (escaped, `<br>`, `•`).
- `wasm.rs` — `#[wasm_bindgen]` string-in/string-out exports.

## Surfaces

- CLI: `init`/`md`/`pdf`/`validate`/`serve`/`mcp`.
- HTTP: axum `POST /api/v1/pdf` + OpenAPI/Swagger.
- MCP: stdio JSON-RPC.
- WASM: `@open-cv/core` powers `packages/landing/src/app/editor`.

## Key decisions

- **Pure core:** no I/O in `open-cv-core` → single source of truth shared
  by CLI, HTTP, MCP and the browser editor.
- **Generated templates:** Go sources → `convert_templates.py` →
  byte-identical minijinja templates; never hand-edit.
- **wkhtmltopdf at the edge:** core renders HTML; the CLI/`serve` shells
  out for PDF — keeps core wasm-clean.
