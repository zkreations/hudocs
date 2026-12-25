---
title: Details
weight: 9
---

The `details` shortcode renders a native collapsible `<details>` disclosure block with Markdown support and zero JavaScript.

## Basic usage

```markdown
{{</* details title="View migration output" */>}}
This content stays collapsed until opened and supports **Markdown**, links, and code blocks.
{{</* /details */>}}
```

### Result

{{< details title="View migration output" >}}
This content stays collapsed until opened and supports **Markdown**, links, and code blocks.

```bash
hugo version
```
{{< /details >}}

## Parameters

| Parameter | Position | Type                 | Required | Description                                         |
| :-------- | :------: | :------------------- | :------: | :-------------------------------------------------- |
| `title`   |   `0`    | {{< type string >}}  |   Yes    | Label displayed in `<summary>`.                     |
| `open`    |    —     | {{< type boolean >}} |    No    | Starts expanded when set to `true`.                 |
| `id`      |    —     | {{< type string >}}  |    No    | Anchor identifier for deep links.                   |
| `class`   |    —     | {{< type string >}}  |    No    | Additional CSS class for the container.             |
