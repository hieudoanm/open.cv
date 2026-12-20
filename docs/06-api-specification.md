# 06 — API Specification

## CLI (`open-cv`)

- `open-cv init` — scaffold `resume.yaml`.
- `open-cv md [-i in.yaml] [-o out.md]`
- `open-cv pdf [-i in.yaml] [-o out.pdf] [-t template]`
- `open-cv validate [file]`
- `open-cv serve [PORT]` (default 8080):
  - `POST /api/v1/pdf` — JSON `ResumeData` → PDF bytes (`?template=`)
  - `GET /api/v1/health`
  - `GET /api/v1/openapi.json`, `GET /api/v1/docs` (Swagger UI)
- `open-cv mcp serve` — stdio JSON-RPC 2.0 (`initialize`, `tools/list`,
  `tools/call`).

## WASM exports (`resume_*`)

`resume_default`, `resume_empty`, `resume_parse`, `resume_parse_yaml`,
`resume_serialize_yaml`, `resume_serialize_json`, `resume_to_markdown`,
`resume_render_html`, `resume_validate`, `resume_list_templates`,
`resume_format_description` — string-in/string-out; JS callers must
`await init()` once first.

## Site routes

`/` landing, `/editor`, `/downloads`, `/docs` → `/open.cv` basePath.
