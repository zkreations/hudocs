---
title: Configuration
weight: 2
---

Hudocs is configured through your site's main **configuration file**. This page describes the available options for setting up the theme.

## Main Settings

### baseURL

Base URL of the documentation site in production.

```toml
baseURL = 'https://example.com/'
```

### enableRobotsTXT

When set to `true`, Hugo generates a `robots.txt` file for the site.

```toml
enableRobotsTXT = true
```

### enableInlineShortcodes

When set to `true`, Hugo allows declaring inline shortcodes directly within Markdown content files.

```toml
enableInlineShortcodes = true
```

### enableGitInfo

When set to `true`, Hugo retrieves information from the Git repository to provide data about the last commit, such as the last modified date of a page.

```toml
enableGitInfo = true
```

### disableKinds

Disables content types that are not needed for a documentation site. In `exampleSite/hugo.toml`, taxonomies and terms are disabled while RSS remains enabled for the posts section:

```toml
disableKinds = ["taxonomy", "term"]
```

Add `"RSS"` to the list if you do not use a blog section or RSS feeds.

## Output Formats (Markdown & LLMs)

Hudocs supports per-page Markdown outputs (`index.md`) used by the AI Assistant actions ("Copy page" and "View as Markdown"), as well as site-level `llms.txt` and `llms-full.txt` indexes. Declare them in `hugo.toml`:

```toml
[outputFormats.llms]
  mediaType = "text/plain"
  baseName = "llms"
  isPlainText = true
  notAlternative = true

[outputFormats.llmsfull]
  mediaType = "text/plain"
  baseName = "llms-full"
  isPlainText = true
  notAlternative = true

[outputFormats.markdown]
  mediaType = "text/markdown"
  baseName = "index"
  isPlainText = true
  notAlternative = true

[outputs]
  home = ["HTML", "RSS", "llms", "llmsfull"]
  section = ["HTML", "RSS", "markdown"]
  page = ["HTML", "markdown"]
```

## Internationalization

To enable multiple languages, define the available languages in the `[languages]` section. Each language requires an identifier, a label, and a weight that determines the order.

```toml
[languages.en]
  label = "English"
  weight = 1

[languages.es]
  label = "Español"
  weight = 2
```

## Rendering and Markdown

Markdown and syntax highlighting options are configured through the `[markup]` section.

### HTML inside Markdown

Allows processing HTML included directly in Markdown files. This option is required for shortcodes and components that use HTML.

```toml
[markup.goldmark.renderer]
  unsafe = true
```

### Syntax Highlighting

Configures Chroma to generate CSS classes in code blocks instead of inline styles. This allows Hudocs to control code block styles according to the active visual theme.

```toml
[markup.highlight]
  noClasses = false
```

### Table of Contents

Defines the heading levels included in the table of contents. With this configuration, `<h2>` and `<h3>` headings are included.

```toml
[markup.tableOfContents]
  startLevel = 2
  endLevel = 3
```

## Theme Parameters

Hudocs-specific options are configured inside `[params]`. Options are organized by functional scope:

### Site

#### description

Global description used for metadata, Open Graph tags, Twitter cards, and the homepage.

```toml
description = "A Hugo theme for documentation sites"
```

#### image_first_eager

When set to `true`, the first image in a page is loaded eagerly with `loading="eager"` and `fetchpriority="high"`. The default value is `true`.

```toml
image_first_eager = true
```

#### env

Optional environment override checked by `robots.txt` alongside `hugo.IsProduction`. When set to `"production"`, `robots.txt` allows crawling (`Disallow:`).

```toml
env = "production"
```

#### pagelink_auto

When set to `true`, the `pagelink` shortcode automatically resolves `title`, `description`, and `icon` from internal target pages when omitted. Set to `false` to require explicit labels. The default value is `true`.

```toml
pagelink_auto = true
```

### Branding

#### brand_icon

Name of an icon from the [Meteor Icons](https://meteoricons.com/) catalog displayed next to the site title in the header navbar. The default value is `"book-open"`.

```toml
brand_icon = "book-open"
```

#### brand_logo

Path to an image used as the logo. When defined, it replaces both the icon configured via `brand_icon` and the site title. Local paths are resolved first from `assets/` (`resources.Get`) and otherwise via `relURL` (e.g. `static/`). External `http(s)` URLs are used as-is.

```toml
brand_logo = "logo.svg"
```

### Documentation

#### docs_section

Root documentation section name. The default value is `"docs"`.

```toml
docs_section = "docs"
```

#### docs_versions

Explicit list and order of versions for the selector. If omitted, Hudocs automatically detects versions from `content/docs/`. Set to `false` for single-version mode.

```toml
docs_versions = ["latest", "1.8", "1.0"]
```

#### docs_expand_tree

Expands all sections in the documentation sidebar navigation tree. When set to `false`, only the active section is expanded automatically. The default value is `false`.

```toml
docs_expand_tree = false
```

#### docs_pagination

Controls documentation page navigation through "Previous" and "Next" links at the bottom of content. The default value is `true`.

```toml
docs_pagination = true
```

#### docs_edit_url

Adds an edit link to the header of each documentation article. The link uses the `pencil` icon and points to the corresponding file in your Git repository.

```toml
docs_edit_url = "https://github.com/your-username/repository/tree/main/content"
```

#### docs_badge_text

Default text displayed on documentation badges enabled across pages. If omitted, it defaults to the localized translation of `"new"` (`i18n "new"`).

```toml
docs_badge_text = "New"
```

#### docs_badge_url

Destination URL for globally configured documentation badges.

```toml
docs_badge_url = "https://example.com"
```

#### docs_ai

Controls the AI Assistant action button in the header of documentation articles. When set to `false`, the AI dropdown is hidden. The default value is `true`.

```toml
docs_ai = true
```

#### docs_copy_markdown

Controls the "Copy page" Markdown action inside the AI Assistant dropdown. The default value is `true`.

```toml
docs_copy_markdown = true
```

#### docs_view_markdown

Controls the "View as Markdown" action inside the AI Assistant dropdown. The default value is `true`.

```toml
docs_view_markdown = true
```

#### docs_chatgpt

Controls the "Open in ChatGPT" action inside the AI Assistant dropdown. The default value is `true`.

```toml
docs_chatgpt = true
```

#### docs_claude

Controls the "Open in Claude" action inside the AI Assistant dropdown. The default value is `true`.

```toml
docs_claude = true
```

#### docs_mcp_url

Optional URL of an external Model Context Protocol (MCP) server for your documentation. When set, adds a "Copy MCP URL" action to the AI Assistant dropdown.

```toml
docs_mcp_url = "https://docs.example.com/mcp"
```

### Code Blocks

#### code_theme

Configures the color theme for syntax-highlighted code blocks. The available themes are `duotone-dark`, `duotone-dark-sky`, `duotone-dark-sea`, `duotone-dark-space`, `duotone-dark-earth`, and `duotone-dark-forest`. The default value is `duotone-dark`.

```toml
code_theme = "duotone-dark"
```

### Posts

#### posts_paginate

Defines the number of articles displayed per page on posts list pages. The default value is `10`.

```toml
posts_paginate = 10
```

#### posts_date_format

Defines the date format used for publication dates in post cards. The format follows Go's date rules. The default value is `2006-01-02`.

```toml
posts_date_format = "January 2, 2006"
```

### Footer

#### footer_date_format

Defines the format used to display the last updated date of pages in the footer. The format follows Go's date rules. The default value is `2006-01-02`.

```toml
footer_date_format = "2006-01-02"
```

#### footer_copyright

Defines the copyright text displayed in the site footer. The value supports Markdown. You can use `{{Year}}` to automatically insert the current year.

```toml
footer_copyright = "Created by [@zkreations](https://zkreations.com)"
```