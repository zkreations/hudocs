---
title: Enlaces de Página
weight: 5
---

El shortcode `pagelink` genera un enlace con título, descripción e ícono para destacar páginas relacionadas o recursos externos.

## Uso básico

Para páginas internas, basta con definir `href`. Hudocs resuelve automáticamente el título, la descripción y el ícono desde la página destino. Para enlaces externos o textos personalizados, indica `title`, `description` e `icon` explícitamente:

```markdown
{{</* pagelink href="/docs/latest/guides" */>}}
{{</* pagelink href="/docs/latest/guides" title="Guías" description="Comienza en Hudocs" icon="book-open" */>}}
{{</* pagelink href="https://gohugo.io/" title="Documentación de Hugo" description="Guías oficiales de Hugo" */>}}
```

### Resultado

{{< pagelink href="/docs/latest/guides" >}}

{{< pagelink href="/docs/latest/guides" title="Guías" description="Comienza en Hudocs" icon="book-open" >}}

{{< pagelink href="https://gohugo.io/" title="Documentación de Hugo" description="Guías oficiales de Hugo" >}}

## Parámetros

| Parámetro     | Posición | Tipo                | Requerido | Descripción                                                     |
| :------------ | :------: | :------------------ | :-------: | :-------------------------------------------------------------- |
| `href`        |    `0`   | {{< type string >}} |     Sí    | Ruta de destino o URL externa.                                  |
| `title`       |    `1`   | {{< type string >}} | Condicional | Título principal del enlace. Opcional en páginas internas cuando la resolución automática está activa. |
| `description` |    `2`   | {{< type string >}} |     No    | Texto descriptivo. También admite `subtitle` como alias.        |
| `icon`        |    `3`   | {{< type string >}} |     No    | Nombre de un ícono de [Meteor Icons](https://meteoricons.com/). |
| `rel`         |    `4`   | {{< type string >}} |     No    | Valor personalizado del atributo `rel`.                         |
| `auto`        |    —     | {{< type boolean >}} |     No    | Resuelve automáticamente `title`, `description` e `icon` desde páginas internas. Sobrescribe `site.Params.pagelink_auto` (por defecto `true`). |

## Metadatos automáticos (páginas internas)

La resolución automática está activada por defecto para páginas internas. Cuando está activa:

- **Título**: se resuelve con el partial `title` (paridad exacta con el título mostrado en el tema).
- **Descripción**: usa el campo `description` del front matter de la página destino; se oculta si está vacío.
- **Ícono**: usa el campo `icon` del front matter de la página destino; se oculta si está vacío.
- **Overrides manuales**: cualquier valor pasado al shortcode tiene prioridad. Pasar `description=""` o `icon=""` oculta ese elemento aunque la página destino lo defina.
- **URL**: usa el `RelPermalink` de la página destino, preservando query strings y fragmentos `#`.

Para desactivarla globalmente en `hugo.toml`:

```toml
[params]
  pagelink_auto = false
```

O por shortcode con `auto=false` (y reactivarla en un enlace puntual con `auto=true`):

```markdown
{{</* pagelink href="/docs/latest/guides" title="Guías" auto=false */>}}
```

## Enlaces externos e íconos

El parámetro `icon` es opcional. Si no se especifica, no se muestra ningún ícono al inicio.

Para los enlaces externos, el shortcode muestra automáticamente un indicador en el extremo derecho. Si además se define un `icon` personalizado, ambos íconos se muestran de forma independiente:

{{< pagelink href="https://github.com/zkreations/hudocs" title="Hudocs GitHub" description="Ver el código fuente" icon="github" >}}

## Enlaces internos y externos

El shortcode delega la resolución del destino en el partial `resolve-link`. Para las rutas internas, `resolve-link` genera la URL correspondiente al idioma activo. Para las URLs externas, `resolve-link` determina los atributos `target` y `rel` que se aplican al enlace.

## Validación

El parámetro `href` es siempre obligatorio.

El parámetro `title` es opcional para páginas internas cuando la resolución automática está activa (comportamiento por defecto). Si se desactiva (`site.Params.pagelink_auto = false` o `auto=false`), el enlace es externo o no se encuentra la página interna, Hugo detiene la compilación e informa del parámetro faltante o la página no encontrada.

Los parámetros `description` e `icon` son opcionales. Si faltan (o están vacíos en la página resuelta), esos elementos se omiten de la tarjeta.
