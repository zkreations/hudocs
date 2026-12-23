---
title: Migración
weight: 4
---

Cambios incompatibles de Hudocs 3.0. Incluye los cambios de v2.0.

## De 2.0 a 3.0

### Hugo estándar

No requiere Hugo Extended ni Dart Sass. Instala `hugo` estándar (`>= 0.164.0`).

### Ruta del módulo

Actualiza `hugo.toml`:

```toml
theme = "github.com/zkreations/hudocs/v3"
```

### CSS personalizado

Renombra `assets/scss/_custom.scss` a `assets/css/custom.css` y pasa de Sass a CSS nativo. Usa variables CSS (`:root { --primary: ...; }`) en lugar de `$primary` / `$secondary`.

### Alias eliminados

Se eliminaron los alias de v1.8: los nombres antiguos de [Parámetros renombrados](#parámetros-renombrados), más `imageFirstEager`, `docs.*` y `code.theme`. Ver [Configuración](/es/docs/latest/getting-started/configuration/).

### Formatos de salida para IA y Markdown

Para habilitar "Copiar página", "Ver como Markdown", `llms.txt` y `llms-full.txt`, añade `[outputFormats.llms]`, `[outputFormats.llmsfull]`, `[outputFormats.markdown]` y `[outputs]` en `hugo.toml`. Ver [Formatos de Salida](/es/docs/latest/getting-started/configuration/#formatos-de-salida-markdown-y-llms).

## De 1.8 a 3.0

Los cambios introducidos en v2.0 siguen vigentes en v3.0.

### Directorio de contenido

Mueve las carpetas de versiones dentro de `content/docs/`:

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

### Shortcodes eliminados

- **`table`:** Quita las etiquetas. Las tablas Markdown se envuelven automáticamente con `render-table.html`.
- **`code`:** Reemplázalo por:
  - Bloques de código con opciones de Chroma (ej. `{filename="main.js" linenos=true hl_lines=[1]}`)
  - `annotated` para código con notas
  - `tabs` y `tab` para pestañas de código

### Separadores

Reemplaza `<---->` por `---` o `<!-- split -->`:

```markdown
{{</* columns */>}}
Columna izquierda
---
Columna derecha
{{</* /columns */>}}
```

### Parámetros renombrados

| 1.8                | 3.0                  | Uso                       |
| :----------------- | :------------------- | :------------------------ |
| `github_repo_edit` | `docs_edit_url`      | URL base de "Editar"      |
| `main_icon`        | `brand_icon`         | Icono de cabecera         |
| `main_logo`        | `brand_logo`         | Ruta del logo             |
| `badge_text`       | `docs_badge_text`    | Texto por defecto (badge) |
| `badge_url`        | `docs_badge_url`     | URL por defecto (badge)   |
| `expand_tree`      | `docs_expand_tree`   | Expandir barra lateral    |
| `pagination`       | `docs_pagination`    | Enlaces anterior/siguiente |
| `date_format`      | `footer_date_format` | Formato de fecha del pie  |
| `copyright`        | `footer_copyright`   | Texto de copyright        |

### Shortcode tab

Ahora es independiente dentro de `tabs`. Pasa el título como primer argumento o parámetro nombrado:

````markdown
{{</* tabs */>}}
{{</* tab "JavaScript" */>}}
```javascript {filename="main.js"}
console.log("Hola");
```
{{</* /tab */>}}
{{</* /tabs */>}}
````

### Shortcode pagelink

Usa `title` y `description` (o `subtitle`) en lugar de `name`. En páginas internas, `title`, `description` e `icon` se resuelven solos salvo que uses `pagelink_auto = false` o `auto=false`:

```markdown
{{</* pagelink href="/docs/latest/getting-started" */>}}
{{</* pagelink href="/docs/latest/getting-started" title="Empezando" description="Guía de configuración" icon="rocket" */>}}
```
