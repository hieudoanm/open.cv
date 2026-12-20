# How to install the OpenCV CLI on Windows

For 64-bit Windows. The `open-cv` CLI renders YAML/JSON resumes to Markdown,
PDF and HTML.

The release binary is a native `.exe`. The install script is bash, so on
Windows run it from **Git Bash** or **WSL** — or download the binary manually.

## Option 1: install script via Git Bash or WSL

```sh
curl -fsSL https://raw.githubusercontent.com/hieudoanm/open.cv/master/scripts/install.sh | bash
```

The script detects Windows and downloads
`cli-open-cv-x86_64-pc-windows-msvc.exe`, installing it to `~/.local/bin/open-cv`
(or the path you pass as `INSTALL_DIR`).

## Option 2: manual download

1. Open the [downloads page](https://hieudoanm.github.io/open.cv/downloads/) and
   download **Windows** under **CLI** —
   `cli-open-cv-x86_64-pc-windows-msvc.exe`.
2. Rename it to `open-cv.exe` and place it in a directory on your `PATH` (for
   example `%LOCALAPPDATA%\Programs\open-cv\` or `C:\tools\`).
3. Open a new terminal and verify:

```powershell
open-cv --version
```

## Troubleshooting

- `open-cv is not recognized` — the directory is not on `PATH`. Add it via
  Settings → Environment Variables, or call the binary by full path.
- SmartScreen warning — the binary is unsigned. Choose **More info → Run
  anyway**.
- `open-cv pdf` fails — install `wkhtmltopdf` for Windows, which the PDF
  renderer shells out to.
