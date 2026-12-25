---
title: Customization
weight: 6
---

Hudocs organizes its styling using CSS cascade layers (`@layer`) and semantic design tokens defined through CSS custom properties in `tokens.css`. You can customize the look and feel of your documentation without modifying the theme's core files.

## Overriding Styles

To customize styles, create an `assets/css/custom.css` file in your Hugo project:

{{< filetree >}}
- my-project/
  - assets/
    - css/
      - custom.css
  - hugo.toml
{{< /filetree >}}

Because Hudocs imports `custom.css` outside of cascade layers, unlayered rules in your custom file naturally take precedence over theme styles without requiring high-specificity selectors or `!important`.

## CSS Design Tokens

All visual properties in Hudocs are mapped to CSS custom properties defined in `:root`. You can customize them in your `custom.css` by targeting `:root` (for light mode or universal values) or `:root.dark` (for dark mode).

### Layout and Dimensions

These variables control the page layout, spacing, and component dimensions:

| Token                  | Default                                 | Description                                 |
| :--------------------- | :-------------------------------------- | :------------------------------------------ |
| `--container-width`    | `1500px`                                | Maximum width of the content container.    |
| `--container-padding`  | `clamp(1rem, 2.5vw, 1.5rem)`            | Horizontal padding of the container.        |
| `--space-block`        | `clamp(1.5rem, 2vw, 1.75rem)`           | Vertical spacing between major layout areas.|
| `--header-height`      | `70px`                                  | Height of the top navigation bar.           |
| `--aside-width`        | `246px`                                 | Width of the sidebar navigation.            |
| `--ease-out`           | `cubic-bezier(0.23, 1, 0.32, 1)`        | Standard easing curve for interactive UI.   |
| `--ease-drawer`        | `cubic-bezier(0.32, 0.72, 0, 1)`        | Easing curve for mobile drawer transitions. |
| `--timing`             | `var(--ease-out)`                       | Alias for the global transition curve.      |
| `--shadow-sm`          | `0px 1px 2px rgb(0 0 0 / 10%)`          | Subtle elevation shadow (`40%` in dark).    |
| `--shadow-lg`          | `0px 5px 10px rgb(0 0 0 / 20%)`         | Overlay shadow for dialogs and dropdowns.   |

### Typography

| Token               | Default                                                                                | Description                    |
| :------------------ | :------------------------- | :----------------------------- |
| `--font-primary`    | `'Inter', sans-serif`      | Main typeface for UI and text. |
| `--font-monospace`  | `SFMono-Regular, Menlo...` | Font stack for code blocks.    |

### Brand Colors

Brand tokens define primary and secondary accent roles and their corresponding container tints:

| Token                      | Default (Light) | Default (Dark) | Description                                  |
| :------------------------- | :-------------- | :------------- | :------------------------------------------- |
| `--primary`                | `#0f766e`       | `#2dd4bf`      | Primary brand color.                         |
| `--on-primary`             | `#ffffff`       | `#09090b`      | Text color on primary background.            |
| `--primary-container`      | `12% primary`   | `12% primary`  | Tinted background for active items and tags. |
| `--on-primary-container`   | `var(--primary)`| `var(--primary)`| Text color on primary container backgrounds. |
| `--primary-selection`      | `15% primary`   | `30% primary`   | Text selection highlight color.              |
| `--secondary`              | `#4338ca`       | `#818cf8`      | Secondary accent color.                      |
| `--on-secondary`           | `#ffffff`       | `#09090b`      | Text color on secondary background.          |
| `--secondary-container`    | `12% secondary` | `12% secondary`| Tinted background for secondary tags.        |
| `--on-secondary-container` | `var(--secondary)` | `var(--secondary)` | Text color on secondary container backgrounds. |

### Surfaces and Backgrounds

Surfaces define backgrounds for the page, containers, menus, and elevated elements:

| Token                      | Default (Light) | Default (Dark) | Description                                  |
| :------------------------- | :-------------- | :------------- | :------------------------------------------- |
| `--surface`                | `#ffffff`       | `#18181b`      | Main page background.                        |
| `--surface-container`      | `#f4f4f5`       | `#222225`      | Background for cards, inputs, and sidebars.  |
| `--surface-container-hover`| `#e4e4e7`       | `#2e2e33`      | Hover state for interactive containers.      |
| `--surface-inverse`        | `#18181b`       | `#f4f4f5`      | Contrasting background for tooltips.         |
| `--on-surface-inverse`     | `#ffffff`       | `#18181b`      | Text color on inverse surfaces.              |
| `--surface-mark`           | `30% #fbbf24`   | `25% #fbbf24`  | Highlight background for search matches.     |

### Text and Borders

| Token                  | Default (Light) | Default (Dark) | Description                                  |
| :--------------------- | :-------------- | :------------- | :------------------------------------------- |
| `--on-surface`         | `#27272a`       | `#ffffff`      | Primary body text color.                     |
| `--on-surface-variant` | `#52525b`       | `#d4d4d8`      | Secondary labels, subtitles, and icons.      |
| `--on-surface-muted`   | `#71717a`       | `#a1a1aa`      | Dimmed or disabled text.                     |
| `--outline`            | `#d4d4d8`       | `#27272a`      | Dividers, borders, and input outlines.       |
| `--scrim`              | `rgb(0 0 0 / 50%)` | `rgb(0 0 0 / 50%)` | Backdrop overlay for modals and dialogs. |
| `--scrollbar-track`    | `var(--surface-container)` | `var(--surface-container)` | Scrollbar track color.     |
| `--scrollbar-thumb`    | `var(--outline)` | `var(--outline)` | Scrollbar thumb color.                      |

### Feedback and Status

These tokens style hint alerts, statuses, and validation messages:

| Token       | Default (Light) | Default (Dark) | Usage                          |
| :---------- | :-------------- | :------------- | :----------------------------- |
| `--info`    | `#0369a1`       | `#38bdf8`      | Informational callouts.        |
| `--success` | `#047857`       | `#34d399`      | Success states and badges.     |
| `--warning` | `#b45309`       | `#fbbf24`      | Warning alerts and advisories. |
| `--error`   | `#be123c`       | `#fb7185`      | Critical errors and hazards.   |

### Data Type Badges

Used by the `type` shortcode to classify programming language types:

| Token               | Default (Light)     | Default (Dark)      | Usage                          |
| :------------------ | :------------------ | :------------------ | :----------------------------- |
| `--type-textual`    | `var(--info)`       | `var(--info)`       | Strings, chars, runes, bytes.  |
| `--type-numeric`    | `var(--warning)`    | `var(--warning)`    | Numbers, integers, floats.     |
| `--type-logical`    | `var(--primary)`    | `var(--primary)`    | Booleans.                      |
| `--type-structural` | `var(--secondary)`  | `var(--secondary)`  | Objects, arrays, maps, sets.   |
| `--type-custom`     | `#7e22ce`           | `#c084fc`           | User-defined types and classes.|

### Code Blocks and Syntax Highlighting

These tokens control code block backgrounds, text, and selection colors:

| Token                | Default (Light) | Default (Dark) | Description                           |
| :------------------- | :-------------- | :------------- | :------------------------------------ |
| `--syntax-bg`        | `#18181b`       | `#09090b`      | Background of code blocks.            |
| `--syntax-bg-deep`   | `#09090b`       | `#000000`      | Deeper background for code headers.   |
| `--syntax-gutter`    | `var(--syntax-bg-deep)` | `var(--syntax-bg-deep)` | Background for code headers and line-number gutters. |
| `--syntax-fg`        | `var(--syntax-uno-2)` | `var(--syntax-uno-2)` | Default text in code blocks.  |
| `--syntax-muted`     | `var(--syntax-uno-4)` | `var(--syntax-uno-4)` | Labels, icons, and line numbers. |
| `--syntax-comment`   | `var(--syntax-uno-5)` | `var(--syntax-uno-5)` | Comment lines.                |
| `--syntax-keyword`   | `var(--syntax-duo-1)` | `var(--syntax-duo-1)` | Language keywords.            |
| `--syntax-string`    | `var(--syntax-duo-1)` | `var(--syntax-duo-1)` | Quoted string literals.       |
| `--syntax-selection` | `color-mix(...)`| `color-mix(...)`| Highlighted line background.         |
| `--syntax-selection-border` | `var(--syntax-duo-1)` | `var(--syntax-duo-1)` | Accent border for highlighted lines. |
| `--syntax-error`     | `var(--error)`  | `var(--error)` | Syntax error token color.             |

Each built-in Duotone code theme overrides the palette slots `--syntax-uno-1`, `--syntax-uno-2`, `--syntax-uno-4`, `--syntax-uno-5`, `--syntax-duo-1`, `--syntax-duo-2`, and `--syntax-duo-3`. Additional mapped tokens (`--syntax-operator`, `--syntax-punctuation`, `--syntax-regex`, `--syntax-number`, `--syntax-constant`, `--syntax-variable`, `--syntax-function`, `--syntax-type`, `--syntax-class`, `--syntax-tag`, `--syntax-attribute`, `--syntax-decorator`, `--syntax-link`, `--syntax-scrollbar-track`, `--syntax-scrollbar-thumb`) are defined in `assets/css/base/tokens.css`.

## Customization Example

Below is a complete example of an `assets/css/custom.css` file that sets a custom font, adjusts the primary color palette, and updates background surfaces:

```css
:root {
  --font-primary: 'Poppins', sans-serif;
  --header-height: 64px;
  --primary: #0284c7;

  /* Custom light surfaces */
  --surface: #ffffff;
  --surface-container: #f8fafc;
}

:root.dark {
  /* Custom dark surfaces */
  --surface: #0f172a;
  --surface-container: #1e293b;
  --primary: #38bdf8;
}
```

