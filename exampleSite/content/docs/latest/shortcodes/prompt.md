---
title: Prompts
weight: 10
---

The `prompt` shortcode displays copyable instructions for AI assistants and coding agents, complementing the article-level AI dropdown.

## Basic usage

```markdown
{{</* prompt title="Set up Hudocs with an agent" actions="copy,chatgpt,claude" */>}}
Read https://hudocs.com/llms.txt and install Hudocs using Hugo Modules.
Verify that `hugo version` is >= 0.164.0.
{{</* /prompt */>}}
```

### Result

{{< prompt title="Set up Hudocs with an agent" actions="copy,chatgpt,claude" >}}
Read https://hudocs.com/llms.txt and install Hudocs using Hugo Modules.
Verify that `hugo version` is >= 0.164.0.
{{< /prompt >}}

## Parameters

| Parameter   | Position | Type                 | Required | Description                                                                   |
| :---------- | :------: | :------------------- | :------: | :---------------------------------------------------------------------------- |
| `title`     |   `0`    | {{< type string >}}  |    No    | Header label. Defaults to the localized `"Prompt"`.                           |
| `actions`   |    —     | {{< type string >}}  |    No    | Comma-separated actions (`copy`, `chatgpt`, `claude`). Default: `copy,chatgpt,claude`. |
| `collapsed` |    —     | {{< type boolean >}} |    No    | Wraps the prompt body in a collapsible `<details>` block.                     |
| `class`     |    —     | {{< type string >}}  |    No    | Additional CSS class for the container.                                       |

Provider actions (`chatgpt`, `claude`) and the AI dropdown respect `params.docs_ai`, `params.docs_chatgpt`, and `params.docs_claude`.
