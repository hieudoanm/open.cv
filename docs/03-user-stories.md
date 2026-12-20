# 03 — User Stories

- **As a job seeker**, I want `open-cv init` + `open-cv pdf` to produce a
  PDF from YAML. _Acceptance:_ `resume.yaml` → `resume.pdf` via
  wkhtmltopdf.
- **As a user**, I want to catch schema errors early. _Acceptance:_
  `open-cv validate` fails fast on bad `resume.yaml`.
- **As a browser user**, I want a no-install editor. _Acceptance:_
  `/editor` edits YAML/JSON matching the `ResumeData` schema.
- **As a developer**, I want to automate rendering. _Acceptance:_
  `open-cv serve` exposes `POST /api/v1/pdf`; `open-cv mcp` for agents.
- **As a maintainer**, I want templates reproducible. _Acceptance:_
  `convert_templates.py` regenerates byte-identical templates.
