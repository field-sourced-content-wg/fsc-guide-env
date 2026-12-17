# FSC Guide Environment

[日本語](README.md) | **English**

[![Helm Lint](https://github.com/field-sourced-content-wg/fsc-guide-env/actions/workflows/helm-lint.yml/badge.svg?branch=main)](https://github.com/field-sourced-content-wg/fsc-guide-env/actions/workflows/helm-lint.yml)
[![Antora Build](https://github.com/field-sourced-content-wg/fsc-guide-env/actions/workflows/antora-build.yml/badge.svg?branch=main)](https://github.com/field-sourced-content-wg/fsc-guide-env/actions/workflows/antora-build.yml)

Environment definition + guide content for the FSC guide workshop, in a single repository.

The guide lives at the repository root (`site.yml` / `ui-config.yml` / `content/`), and the workloads live in `helm/`. The guide is available in Japanese and English.

## Preview the guide locally

You can run the Showroom guide with **podman** (no npm on the host).
The split UI (Terminal / Console tabs) is available only on RHDP. Locally you get a preview of the guide HTML.

```bash
# Run from the repository root (the directory that contains site.yml)
cd /path/to/fsc-guide-env

# 1. First time only: install the module inside the container
podman run --rm -v "$PWD:/antora" --workdir /antora --entrypoint npm \
  ghcr.io/juliaaano/antora-viewer install @andrew-jones/antora-tabs-extension

# 2. Start the preview
podman run --rm --name antora -v "$PWD:/antora" -p 8080:8080 -i -t \
  ghcr.io/juliaaano/antora-viewer
```

Browser: [http://localhost:8080/](http://localhost:8080/) (redirects to the Japanese guide at `/modules/index.html`). The English guide is at [http://localhost:8080/modules/en/index.html](http://localhost:8080/modules/en/index.html), and you can switch languages from the sidebar.

To stop: press `Ctrl+C` in the terminal where you started it, or run `podman stop antora` from another terminal.

Notes:
- **Always run from the root of this repository** (`site.yml` must be visible)
- Startup fails if port 8080 is in use. Check with `lsof -iTCP:8080 -sTCP:LISTEN`. If you cannot free it, use `-p 8081:8080` and open `http://localhost:8081/`
- On SELinux hosts, add `:z` to the volume (for example `"$PWD:/antora:z"`)

## Order from RHDP

See [helm/README.md](helm/README.md) for details (Japanese only).

Key points:

1. Set this repository as the GitOps Repo URL (Path: `helm`)
2. Turn **Deploy Showroom?** ON (the guide is deployed from the root `site.yml` / `content/`)

## Repository layout

```
fsc-guide-env/
├── site.yml          # Antora playbook
├── ui-config.yml     # Showroom UI tabs
├── content/          # AsciiDoc guide
│   ├── antora.yml    # Registers both nav.adoc files (Japanese and English)
│   └── modules/
│       ├── ROOT/     # Japanese (nav.adoc / pages/)
│       └── en/       # English (nav.adoc / pages/, same file names as ROOT)
├── supplemental-ui/  # Showroom UI overrides (language switching)
├── package.json      # Antora extensions (tabs, etc.)
└── helm/             # App-of-Apps / workloads
```

## Bilingual setup (Japanese / English)

- Japanese lives in `content/modules/ROOT/`, English in `content/modules/en/`. **Keep page file names identical in both languages** (the language switch link jumps to the page with the same name)
- When you add or rename a page, update both `ROOT/nav.adoc` and `en/nav.adoc`
- `supplemental-ui/` overrides two templates of the UI bundle:
  - `nav-menu.hbs`: shows only the nav of the current language in the sidebar, with a "日本語 | English" switch link at the top
  - `pagination.hbs`: keeps previous/next page links from crossing languages
- Do not put the language switch link in nav.adoc. If you put `xref:en:...` in a nav file, Antora locates a page by its first occurrence in the navigation, which breaks the previous/next links and breadcrumbs of the English pages
- In the English pages, use explicit IDs (for example `[#injected-variables]`) when linking to a section anchor

## Related repositories

| Repository | Contents |
|---|---|
| [fsc-guide-env](https://github.com/field-sourced-content-wg/fsc-guide-env) (this repository) | Environment definition (`helm/`) + guide (root) |
| [fsc-backlog](https://github.com/field-sourced-content-wg/fsc-backlog) | Backlog and issue tracking |
| [field-sourced-content-template](https://github.com/rhpds/field-sourced-content-template) | Official template (Helm / Ansible) |
