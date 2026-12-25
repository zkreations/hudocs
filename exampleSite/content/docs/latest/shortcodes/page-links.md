---
title: Page Links
weight: 5
---

The `pagelink` shortcode generates a link with a title, description, and icon to highlight related pages or external resources.

## Basic usage

For internal pages, you only need `href`. Hudocs automatically resolves the title, description, and icon from the target page. For external links or custom labels, define `title`, `description`, and `icon` explicitly:

```markdown
{{</* pagelink href="/docs/latest/guides" */>}}
{{</* pagelink href="/docs/latest/guides" title="Guides" description="Get started with Hudocs" icon="book-open" */>}}
{{</* pagelink href="https://gohugo.io/" title="Hugo Documentation" description="Official Hugo guides" */>}}
```

### Result

{{< pagelink href="/docs/latest/guides" >}}

{{< pagelink href="/docs/latest/guides" title="Guides" description="Get started with Hudocs" icon="book-open" >}}

{{< pagelink href="https://gohugo.io/" title="Hugo Documentation" description="Official Hugo guides" >}}

## Parameters

| Parameter     | Position | Type                | Required | Description                                                      |
| :------------ | :------: | :------------------ | :------: | :--------------------------------------------------------------- |
| `href`        |    `0`   | {{< type string >}} |   Yes    | Destination path or external URL.                                |
| `title`       |    `1`   | {{< type string >}} | Conditional | Main title of the link. Optional for internal pages when automatic resolution is enabled. |
| `description` |    `2`   | {{< type string >}} |    No    | Descriptive text. Also accepts `subtitle` as an alias.           |
| `icon`        |    `3`   | {{< type string >}} |    No    | Name of a [Meteor Icons](https://meteoricons.com/) icon.         |
| `rel`         |    `4`   | {{< type string >}} |    No    | Custom value for the `rel` attribute.                            |
| `auto`        |    —     | {{< type boolean >}} |    No    | Automatically resolves `title`, `description`, and `icon` from internal pages. Overrides `site.Params.pagelink_auto` (default `true`). |

## Automatic metadata (internal pages)

Automatic resolution is enabled by default for internal pages. When active:

- **Title**: resolved with the `title` partial (matching the page title displayed across the theme).
- **Description**: uses the target page's `description` front matter field; hidden if empty.
- **Icon**: uses the target page's `icon` front matter field; hidden if empty.
- **Manual overrides**: any value passed to the shortcode takes priority. Passing `description=""` or `icon=""` hides that element even if the target page defines it.
- **URL**: uses the target page's `RelPermalink`, preserving any query string or `#fragment`.

To disable it globally in `hugo.toml`:

```toml
[params]
  pagelink_auto = false
```

Or per shortcode with `auto=false` (and re-enable it on a specific call with `auto=true`):

```markdown
{{</* pagelink href="/docs/latest/guides" title="Guides" auto=false */>}}
```

## External links and icons

The `icon` parameter is optional. If not specified, no icon is shown at the beginning.

For external links, the shortcode automatically displays an indicator on the right side. If a custom `icon` is also defined, both icons are displayed independently:

{{< pagelink href="https://github.com/zkreations/hudocs" title="Hudocs GitHub" description="View the source code" icon="github" >}}

## Internal and external links

The shortcode delegates destination resolution to the `resolve-link` partial. For internal paths, `resolve-link` generates the URL corresponding to the active language. For external URLs, `resolve-link` determines the `target` and `rel` attributes applied to the link.

## Validation

The `href` parameter is always required.

The `title` parameter is optional for internal pages when automatic resolution is enabled (the default). If automatic resolution is disabled (`site.Params.pagelink_auto = false` or `auto=false`), the link is external, or the internal page cannot be resolved, Hugo stops the build and reports the missing parameter or unresolved page.

The `description` and `icon` parameters are optional. If missing (or empty on the resolved page), those elements are omitted from the card.
