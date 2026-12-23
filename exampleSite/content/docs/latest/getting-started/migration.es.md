---
title: Migración
weight: 4
---

Cambios incompatibles de Hudocs 3.0. Incluye los cambios de v2.0.

## De 2.0 a 3.0

- **Hugo estándar:** Ya no se requiere Hugo Extended ni Dart Sass. Instala Hugo estándar 0.164.0 o superior.
- **Ruta del módulo:** Actualiza la importación del tema en `hugo.toml` a la ruta de v3 indicada abajo.
- **CSS personalizado:** Renombra `assets/scss/_custom.scss` a `assets/css/custom.css` y pasa de Sass a CSS nativo con variables (p. ej. `--primary`) en lugar de `$primary` y `$secondary`.
- **Alias eliminados:** Se retiraron los nombres de v1.8 incluidos en [Parámetros renombrados](#parámetros-renombrados), además de `imageFirstEager`, `docs.*` y `code.theme`. Ver [Configuración](/es/docs/latest/getting-started/configuration/).
- **Salidas de IA y Markdown:** Activa Copiar página, Ver como Markdown, llms.txt y llms-full.txt configurando `[outputFormats]` y `[outputs]` en `hugo.toml`. Ver [Formatos de Salida](/es/docs/latest/getting-started/configuration/#formatos-de-salida-markdown-y-llms).

```toml
theme = "github.com/zkreations/hudocs/v3"
```

## De 1.8 a 3.0

Los cambios introducidos en v2.0 siguen vigentes en v3.0.

### Directorio de contenido

Mueve las carpetas de versiones dentro de `content/docs/`:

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

### Shortcodes y separadores

- **table eliminado:** Quita las etiquetas; las tablas Markdown tienen desplazamiento horizontal mediante `render-table.html`.
- **code eliminado:** Usa bloques de código con opciones de Chroma, `annotated` para notas, o `tabs` y `tab` para pestañas.
- **Separadores:** Reemplaza `<---->` por `---` o `<!-- split -->`.
- **tab:** Ahora es independiente dentro de `tabs`; pasa la etiqueta como primer argumento o con `title`.
- **pagelink:** Usa `title` y `description` (o `subtitle`) en lugar de `name`. En páginas internas los metadatos se resuelven automáticamente salvo que se desactive con `pagelink_auto = false` o `auto=false`.

````markdown
{{</* tabs */>}}
{{</* tab "JavaScript" */>}}
```javascript {filename="main.js"}
console.log("Hola");
```
{{</* /tab */>}}
{{</* /tabs */>}}

{{</* pagelink href="/docs/latest/getting-started" */>}}
````

### Parámetros renombrados

| 1.8                | 3.0                  | Uso                        |
| :----------------- | :------------------- | :------------------------- |
| `github_repo_edit` | `docs_edit_url`      | URL base de "Editar"       |
| `main_icon`        | `brand_icon`         | Icono de cabecera          |
| `main_logo`        | `brand_logo`         | Ruta del logo              |
| `badge_text`       | `docs_badge_text`    | Texto por defecto (badge)  |
| `badge_url`        | `docs_badge_url`     | URL por defecto (badge)    |
| `expand_tree`      | `docs_expand_tree`   | Expandir barra lateral     |
| `pagination`       | `docs_pagination`    | Enlaces anterior/siguiente |
| `date_format`      | `footer_date_format` | Formato de fecha del pie   |
| `copyright`        | `footer_copyright`   | Texto de copyright         |
