# How to install the OpenCV CLI on Linux

For x86_64 Linux distributions. The `open-cv` CLI renders YAML/JSON resumes to
Markdown, PDF and HTML.

## Option 1: install script (recommended)

```sh
curl -fsSL https://raw.githubusercontent.com/hieudoanm/open.cv/master/scripts/install.sh | bash
```

The script detects `linux/x86_64` and downloads
`cli-open-cv-x86_64-unknown-linux-gnu` from the
[latest release](https://github.com/hieudoanm/open.cv/releases/latest). It
installs to `~/.local/bin/open-cv` — override with `INSTALL_DIR=/path`.

## Option 2: manual download

1. Open the [downloads page](https://hieudoanm.github.io/open.cv/downloads/) and
   download **Linux** under **CLI** —
   `cli-open-cv-x86_64-unknown-linux-gnu`.
2. Make it executable and move it onto your `PATH`:

```sh
chmod +x cli-open-cv-x86_64-unknown-linux-gnu
mv cli-open-cv-x86_64-unknown-linux-gnu ~/.local/bin/open-cv
```

3. Verify:

```sh
open-cv --version
```

## Troubleshooting

- `open-cv: command not found` — ensure `~/.local/bin` is on your `PATH`
  (most distributions already include it).
- `No such file or directory` on a glibc system — the binary is built against
  glibc; on musl-based distros (Alpine) build from source instead.
- `open-cv pdf` fails — install `wkhtmltopdf` (`apt install wkhtmltopdf` or
  your distro's equivalent), which the PDF renderer shells out to.
