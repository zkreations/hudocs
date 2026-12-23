---
title: Migration
weight: 4
---

Breaking changes for Hudocs 3.0. Includes all v2.0 changes.

## From 2.0 to 3.0

- **Standard Hugo:** Hugo Extended and Dart Sass are no longer required. Install standard Hugo 0.164.0 or higher.
- **Module path:** Update your theme import in `hugo.toml` to the v3 path below.
- **Custom CSS:** Rename `assets/scss/_custom.scss` to `assets/css/custom.css` and convert Sass to native CSS using custom properties (e.g. `--primary`) instead of `$primary` and `$secondary`.
- **Removed aliases:** Legacy v1.8 names were removed, including the old keys in [Renamed Parameters](#renamed-parameters), plus `imageFirstEager`, `docs.*`, and `code.theme`. See [Configuration](/docs/latest/getting-started/configuration/).
- **AI and Markdown outputs:** Enable Copy page, View as Markdown, llms.txt, and llms-full.txt by configuring `[outputFormats]` and `[outputs]` in `hugo.toml`. See [Output Formats](/docs/latest/getting-started/configuration/#output-formats-markdown--llms).

```toml
theme = "github.com/zkreations/hudocs/v3"
```

## From 1.8 to 3.0

Changes introduced in v2.0 still apply in v3.0.

### Content Directory

Move version folders inside `content/docs/`:

{{< tabs >}}
{{< tab "1.8" >}}
{{< filetree >}}
- content/
  - 1.0/
    - _index.md
{{< /filetree >}}
{{< /tab >}}
{{< tab "3.0" >}}
{{< filetree >}}
- content/
  - docs/
    - _index.md
    - latest/
    - 1.8/
{{< /filetree >}}
{{< /tab >}}
{{< /tabs >}}

### Shortcodes and Separators

- **table removed:** Drop the wrapper tags; Markdown tables now scroll horizontally via `render-table.html`.
- **code removed:** Use fenced code blocks with Chroma options, `annotated` for notes, or `tabs` and `tab` for multi-language blocks.
- **Separators:** Replace `<---->` with `---` or `<!-- split -->`.
- **tab:** Now standalone inside `tabs`; pass the label as the first argument or via `title`.
- **pagelink:** Use `title` and `description` (or `subtitle`) instead of `name`. Internal pages resolve metadata automatically unless disabled with `pagelink_auto = false` or `auto=false`.

````markdown
{{</* tabs */>}}
{{</* tab "JavaScript" */>}}
```javascript {filename="main.js"}
console.log("Hello");
```
{{</* /tab */>}}
{{</* /tabs */>}}

{{</* pagelink href="/docs/latest/getting-started" */>}}
````

### Renamed Parameters

| 1.8                | 3.0                  | Use                        |
| :----------------- | :------------------- | :------------------------- |
| `github_repo_edit` | `docs_edit_url`      | "Edit this page" base URL  |
| `main_icon`        | `brand_icon`         | Header icon                |
| `main_logo`        | `brand_logo`         | Header logo path           |
| `badge_text`       | `docs_badge_text`    | Default badge text         |
| `badge_url`        | `docs_badge_url`     | Default badge URL          |
| `expand_tree`      | `docs_expand_tree`   | Expand sidebar by default  |
| `pagination`       | `docs_pagination`    | Prev/next links            |
| `date_format`      | `footer_date_format` | Footer date format         |
| `copyright`        | `footer_copyright`   | Footer copyright text      |
