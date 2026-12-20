# open-cv-cli

The `open-cv` command-line binary: converts `resume.yaml` into Markdown, HTML and
PDF, validates it against the schema, serves an HTTP PDF API, and runs an MCP
server for LLM clients. All resume logic lives in
[`open-cv-core`](../open-cv-core).

## Commands

```sh
open-cv init                      # create resume.yaml with the default structure
open-cv md [-i resume.yaml] [-o resume.md]        # YAML -> Markdown
open-cv pdf [-i resume.yaml] [-o resume.pdf] [-t template]  # YAML -> PDF
open-cv validate [file]           # check resume.yaml against the schema
open-cv serve                     # HTTP API on $PORT (default 8080)
open-cv mcp serve                 # MCP server over stdio (JSON-RPC 2.0)
open-cv --version
```

`pdf` renders HTML via `open-cv-core` templates, then invokes `wkhtmltopdf`
(A4, zero margins) — install it for PDF output.

## serve endpoints

| Route                      | Description                                              |
| -------------------------- | -------------------------------------------------------- |
| `POST /api/v1/pdf`         | JSON `ResumeData` body → `application/pdf`; `?template=` |
| `GET /api/v1/health`       | `{"status":"ok"}`                                        |
| `GET /api/v1/openapi.json` | OpenAPI 3 document                                       |
| `GET /api/v1/docs`         | Swagger UI                                               |

## Examples

```sh
open-cv init
open-cv validate
open-cv md -i resume.yaml -o resume.md
open-cv pdf -t classic/classic -o resume.pdf
PORT=8080 open-cv serve &
curl -X POST localhost:8080/api/v1/pdf -H 'content-type: application/json' -d @resume.json -o resume.pdf
```

See the crate `AGENTS.md` for conventions.
