# CLI reference

`open-cv` is a single binary with six subcommands. Run `open-cv --help` or
`open-cv <command> --help` for the authoritative flag list.

## `open-cv init`

Writes `DEFAULT_RESUME_YAML` to `resume.yaml` in the current directory.
Fails if the file already exists — delete it first to regenerate.

```sh
open-cv init
```

## `open-cv md`

Renders the resume to Markdown.

| Flag             | Default       | Description             |
| ---------------- | ------------- | ----------------------- |
| `-i`, `--input`  | `resume.yaml` | Input YAML or JSON file |
| `-o`, `--output` | `resume.md`   | Output Markdown file    |

```sh
open-cv md -i cv.yaml -o cv.md
```

## `open-cv pdf`

Renders the resume to PDF via HTML + `wkhtmltopdf`.

| Flag               | Default           | Description                      |
| ------------------ | ----------------- | -------------------------------- |
| `-i`, `--input`    | `resume.yaml`     | Input YAML or JSON file          |
| `-o`, `--output`   | `resume.pdf`      | Output PDF file                  |
| `-t`, `--template` | `classic/classic` | Template name (`family/variant`) |

`wkhtmltopdf` must be on your `PATH`. See [Templates](../guides/templates.md)
for the full list.

```sh
open-cv pdf -t sidebar/modern -o resume.pdf
```

## `open-cv validate`

Parses and validates a resume file against the schema. Prints the first
error to stderr and exits nonzero on failure.

```sh
open-cv validate            # defaults to resume.yaml
open-cv validate cv.json
```

## `open-cv serve`

Starts an HTTP server that accepts resume JSON and returns PDFs — see
[HTTP server](../guides/http-server.md) and the
[HTTP API reference](http-api.md). The listen port comes from the `PORT`
environment variable (default `8080`).

```sh
PORT=9090 open-cv serve
```

## `open-cv mcp serve`

Runs an MCP (Model Context Protocol) stdio server for LLM clients — see
[MCP server](../guides/mcp-server.md).

```sh
open-cv mcp serve
```

## Exit codes

- `0` — success (including `--help`/`--version`, owned by clap)
- `1` — runtime error; message printed as `open-cv: <err>` on stderr
- `2` — usage error (bad flags, missing subcommand)
