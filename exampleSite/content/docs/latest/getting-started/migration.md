---
title: Migration
weight: 4
---

Breaking changes for Hudocs 3.0. Includes all v2.0 changes.

## From 2.0 to 3.0

### Standard Hugo

No Hugo Extended or Dart Sass needed. Install standard `hugo` (`>= 0.164.0`).

### Module Path

Update `hugo.toml`:

```toml
theme = "github.com/zkreations/hudocs/v3"
```

### Custom CSS

Rename `assets/scss/_custom.scss` to `assets/css/custom.css` and convert Sass to native CSS. Use CSS variables (`:root { --primary: ...; }`) instead of `$primary` / `$secondary`.

### Removed Aliases

Legacy v1.8 aliases were removed: the old names in [Renamed Parameters](#renamed-parameters), plus `imageFirstEager`, `docs.*`, and `code.theme`. See [Configuration](/docs/latest/getting-started/configuration/).

### Output Formats for AI & Markdown

To enable "Copy page", "View as Markdown", `llms.txt`, and `llms-full.txt`, add `[outputFormats.llms]`, `[outputFormats.llmsfull]`, `[outputFormats.markdown]`, and `[outputs]` to `hugo.toml`. See [Output Formats](/docs/latest/getting-started/configuration/#output-formats-markdown--llms).

## From 1.8 to 3.0

Changes introduced in v2.0 still apply in v3.0.

### Content Directory

Move version folders inside `content/docs/`:

```text
# 1.8
content/
└── 1.0/
    └── _index.md

# 3.0
content/
└── docs/
    ├── _index.md
    ├── latest/
    └── 1.8/
```

### Removed Shortcodes

- **`table`:** Remove the wrapper tags. Markdown tables now wrap automatically via `render-table.html`.
- **`code`:** Use instead:
  - Fenced code blocks with Chroma options (e.g. `{filename="main.js" linenos=true hl_lines=[1]}`)
  - `annotated` for code with notes
  - `tabs` and `tab` for code tabs

### Separators

Replace `<---->` with `---` or `<!-- split -->`:

```markdown
{{</* columns */>}}
Left column
---
Right column
{{</* /columns */>}}
```

### Renamed Parameters

| 1.8                | 3.0                  | Use                       |
| :----------------- | :------------------- | :------------------------ |
| `github_repo_edit` | `docs_edit_url`      | "Edit this page" base URL |
| `main_icon`        | `brand_icon`         | Header icon               |
| `main_logo`        | `brand_logo`         | Header logo path          |
| `badge_text`       | `docs_badge_text`    | Default badge text        |
| `badge_url`        | `docs_badge_url`     | Default badge URL         |
| `expand_tree`      | `docs_expand_tree`   | Expand sidebar by default |
| `pagination`       | `docs_pagination`    | Prev/next links           |
| `date_format`      | `footer_date_format` | Footer date format        |
| `copyright`        | `footer_copyright`   | Footer copyright text     |

### Tab Shortcode

Now standalone inside `tabs`. Pass the title as the first argument or named parameter:

````markdown
{{</* tabs */>}}
{{</* tab "JavaScript" */>}}
```javascript {filename="main.js"}
console.log("Hello");
```
{{</* /tab */>}}
{{</* /tabs */>}}
````

### Pagelink Shortcode

Use `title` and `description` (or `subtitle`) instead of `name`. Internal pages auto-resolve `title`, `description`, and `icon` unless disabled with `pagelink_auto = false` or `auto=false`:

```markdown
{{</* pagelink href="/docs/latest/getting-started" */>}}
{{</* pagelink href="/docs/latest/getting-started" title="Getting Started" description="Setup guide" icon="rocket" */>}}
```
