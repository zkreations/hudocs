<p align="center">
  <img src="https://raw.githubusercontent.com/zkreations/hudocs/refs/heads/main/images/logo.png" width="75" alt="Hudocs" />
  <h1 align="center">Hudocs</h1>
</p>

<p align="center">Documentation theme for Hugo, built with its native asset pipeline and no Node.js dependencies.</p>

<p align="center">
  <a href="https://github.com/zkreations/hudocs/blob/main/LICENSE"><img src="https://img.shields.io/github/license/zkreations/hudocs?style=for-the-badge&labelColor=030712&color=0d9488" alt="license"></a>
  <a href="https://github.com/zkreations/hudocs/releases"><img src="https://img.shields.io/github/v/release/zkreations/hudocs?style=for-the-badge&labelColor=030712&color=0d9488" alt="release"></a>
  <a href="https://app.netlify.com/projects/hudocs/deploys"><img src="https://img.shields.io/netlify/4f5686e0-d6f8-4ff8-ba4e-901d19644dfe?style=for-the-badge&labelColor=030712&color=0d9488&logo=netlify&logoColor=white" alt="netlify"></a>
</p>

<p align="center">
  <a href="https://hudocs.com/"><strong>View a live demo →</strong></a>
</p>

![cover](https://raw.githubusercontent.com/zkreations/hudocs/main/images/cover.png)

## At a glance

| | Hudocs |
| :--- | :--- |
| **Build toolchain** | Standard Hugo `0.164.0+` only (no Extended, Dart Sass, Node.js, or post-build CLI) |
| **Search index** | Built by Hugo at compile time ([FlexSearch](https://github.com/nextapps-de/flexsearch), isolated per version & language) |
| **Versioning** | Folder-driven inside `content/docs/` (isolated sidebar, search, and switcher) |
| **AI / LLM output** | Native `llms.txt`, `llms-full.txt`, and per-page `index.md` outputs |
| **Interactivity** | Native HTML/CSS first; search JS loads on demand |
| **CSS overrides** | Unlayered `assets/css/custom.css` + semantic tokens (no `!important` needed) |

## Features

- **Multilingual (i18n):** Standard Hugo i18n routing and translations.
- **Performance & security:** Tuned for [Core Web Vitals](https://pagespeed.web.dev/report?url=https://hudocs.com); A+ on [Mozilla Observatory](https://observatory.mozilla.org/analyze/hudocs.com).
- **Themes:** Light/dark switcher and 6 built-in Duotone code themes.
- **Authoring:** GitHub-style Markdown alerts, vendored [Meteor Icons](https://meteoricons.com/) v5, and [built-in shortcodes](#shortcodes).
- **AI page actions:** Header dropdown for Copy/View Markdown, ChatGPT, Claude, and optional MCP links.
- **Optional blog:** Paginated posts with cards, dates, and RSS.

## Documentation

Installation, configuration, shortcodes, translations, and customization docs: [hudocs.com](https://hudocs.com/docs/latest/getting-started/installation/).

## Documentation Structure

The mode is inferred from the layout inside `content/docs/`.

### Single-version

No version dropdown; clean URLs:

```text
content/
└── docs/
    ├── _index.md
    ├── getting-started.md
    └── configuration.md
```

### Multi-version

Group each release in a subdirectory:

```text
content/
└── docs/
    ├── latest/
    │   ├── _index.md
    │   └── ...
    ├── 1.8/
    │   ├── _index.md
    │   └── ...
    └── 1.0/
        ├── _index.md
        └── ...
```

## Shortcodes

| Shortcode | Purpose |
| :--- | :--- |
| `{{< steps >}}` | Numbered step-by-step lists |
| `{{< tabs >}}` / `{{< tab >}}` | Tabbed content (synced, nested, merges consecutive syntax tabs) |
| `{{< annotated >}}` | Code, tabs, or tables paired with notes |
| `{{< type >}}` | Badges for data types, expressions, and parameters |
| `{{< hint >}}` | Alert blocks (`info`, `warning`, `danger`, `success`) |
| `{{< button >}}` | Primary/secondary buttons with i18n link resolution |
| `{{< pagelink >}}` | Link card with title and description |
| `{{< columns >}}` | Multi-column layout |
| `{{< details >}}` | Collapsible block with Markdown support |
| `{{< prompt >}}` | Copyable AI prompt card (optional ChatGPT/Claude links) |
| `{{< filetree >}}` | Collapsible directory tree from a Markdown list |

## Requirements

- Hugo 0.164.0+ (standard edition)
- [Git](https://git-scm.com/downloads)
- [Go](https://go.dev/) (Hugo Modules only)

## Installation

### 1. Hugo Modules (recommended)

Requires Go.

1. Initialize modules (if needed):
   ```bash
   hugo mod init github.com/your-username/my-docs
   ```
2. Add the theme to `hugo.toml`:
   ```toml
   theme = "github.com/zkreations/hudocs/v3"
   ```
3. Fetch the module:
   ```bash
   hugo mod get github.com/zkreations/hudocs/v3
   ```

### 2. Git Submodule

No Go required; pins to a commit:

```bash
git submodule add https://github.com/zkreations/hudocs themes/hudocs
```

```toml
theme = "hudocs"
```

### 3. Direct Clone

Useful if you plan to edit the theme source:

```bash
git clone https://github.com/zkreations/hudocs themes/hudocs
```

```toml
theme = "hudocs"
```

## Updating

**Hugo Modules**
```bash
hugo mod get -u github.com/zkreations/hudocs/v3
```

**Git Submodule**
```bash
git submodule update --remote --merge
```

**Direct Clone**
```bash
git -C themes/hudocs pull
```

## Quick Start

With Git Submodule or Direct Clone:

```bash
cp themes/hudocs/exampleSite/hugo.toml .
cp -R themes/hudocs/exampleSite/content .
hugo server
```

With Hugo Modules, copy the [`exampleSite`](https://github.com/zkreations/hudocs/tree/main/exampleSite) files from GitHub, then run:

```bash
hugo server
```

## Contributions

Contributions are welcome. Keep these guidelines in mind:

- Keep configuration minimal.
- Prefer native HTML and CSS over JavaScript.
- Respect user-level customization hooks and tokens.

## Support

If this theme is useful, you can [star the repo](https://github.com/zkreations/hudocs/stargazers) or [buy me a coffee](https://ko-fi.com/zkreations).

## License

[MIT License](LICENSE)
