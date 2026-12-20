# OpenCV — latest build

![OpenCV — resume rendering from YAML to Markdown, HTML and PDF](assets/branding/png/og.png)

OpenCV is a Rust CLI that turns a `resume.yaml` into Markdown, HTML (64
print-ready templates) and PDF via `wkhtmltopdf`. It also serves an HTTP API
(`open-cv serve`) and an MCP server (`open-cv mcp serve`) for LLM clients, and
`open-cv-core` compiles to WebAssembly for the landing page editor.

## Download

| Platform            | Asset                                     |
| ------------------- | ----------------------------------------- |
| Linux x86_64        | `cli-open-cv-x86_64-unknown-linux-gnu`    |
| Linux ARM64         | `cli-open-cv-aarch64-unknown-linux-gnu`   |
| macOS Apple Silicon | `cli-open-cv-aarch64-apple-darwin`        |
| macOS Intel         | `cli-open-cv-x86_64-apple-darwin`         |
| Windows x86_64      | `cli-open-cv-x86_64-pc-windows-msvc.exe`  |
| Windows ARM64       | `cli-open-cv-aarch64-pc-windows-msvc.exe` |

Or install from source:

```sh
./scripts/install.sh            # release binary, cargo fallback
cargo install open-cv-cli        # once published
```

`pdf` generation requires `wkhtmltopdf` on PATH.

## Quick start

```sh
open-cv init                    # create resume.yaml
open-cv md                      # resume.yaml -> resume.md
open-cv pdf -t classic/classic  # resume.yaml -> resume.pdf
open-cv validate                # check resume.yaml against the schema
open-cv serve                   # POST /api/v1/pdf (JSON -> PDF)
open-cv mcp serve               # MCP server over stdio
```

## Documentation

- [README](https://github.com/hieudoanm/open.cv#readme)
- [Landing](https://hieudoanm.github.io/open.cv/)
