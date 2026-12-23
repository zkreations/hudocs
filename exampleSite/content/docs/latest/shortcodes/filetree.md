---
title: File Tree
weight: 11
---

The `filetree` shortcode renders a collapsible directory tree from a Markdown list with zero JavaScript.

## Basic usage

End folder names with `/`, wrap highlighted entries in `**...**`, append inline comments after whitespace, and add `[closed]` to collapse a folder by default:

```markdown
{{</* filetree */>}}
- content/
  - _index.md
  - docs/ [closed]
    - configuration.md
- layouts/
  - **main.css** Entry stylesheet
- hugo.toml
{{</* /filetree */>}}
```

### Result

{{< filetree >}}
- content/
  - _index.md
  - docs/ [closed]
    - configuration.md
- layouts/
  - **main.css** Entry stylesheet
- hugo.toml
{{< /filetree >}}

## Parameters

| Parameter | Position | Type                | Required | Description                             |
| :-------- | :------: | :------------------ | :------: | :-------------------------------------- |
| `class`   |   `0`    | {{< type string >}} |    No    | Additional CSS class for the container. |
