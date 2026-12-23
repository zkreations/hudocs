---
title: Avisos y Alertas
weight: 3
---

El shortcode `hint` genera bloques destacados para mostrar información, recomendaciones, advertencias o alertas dentro de la documentación.

## Uso básico

Puedes especificar el tipo de aviso como primer parámetro posicional:

```markdown
{{</* hint info */>}}
Este es un aviso de **información**.
{{</* /hint */>}}
```

### Resultado

{{< hint info >}}
Este es un aviso de **información**.
{{< /hint >}}

## Parámetros

| Parámetro | Posición | Tipo                | Requerido | Descripción                                                     |
| :-------- | :------: | :------------------ | :-------: | :-------------------------------------------------------------- |
| `type`    |    `0`   | {{< type string >}} |     No    | Tipo de aviso. Se utiliza para generar la clase `alert-{type}`. |
| `icon`    |    `1`   | {{< type string >}} |     No    | Nombre de un ícono de [Meteor Icons](https://meteoricons.com/). |
| `title`   |    —     | {{< type string >}} |     No    | Título opcional mostrado sobre el contenido del aviso.          |

`type` e `icon` pueden especificarse mediante parámetros nombrados o posicionales; `title` se indica como parámetro nombrado.

## Tipos de aviso

Hudocs no limita los valores de `type`. Los siguientes valores tienen estilos definidos por el tema:

| Tipo        | Uso                                                   |
| :---------- | :---------------------------------------------------- |
| `info`      | Información y notas complementarias.                  |
| `note`      | Notas generales (misma paleta que `info`).            |
| `success`   | Confirmaciones o resultados satisfactorios.           |
| `tip`       | Recomendaciones útiles (misma paleta que `success`).  |
| `important` | Información clave que requiere atención.              |
| `warning`   | Advertencias y posibles inconvenientes.               |
| `danger`    | Riesgos o acciones destructivas.                      |
| `caution`   | Avisos críticos (misma paleta que `danger`).          |

Si no se especifica `type`, el aviso utiliza la apariencia neutra del tema:

```markdown
{{</* hint */>}}
Una anotación general.
{{</* /hint */>}}
```

{{< hint >}}
Una anotación **general**.
{{< /hint >}}

## Íconos

Puedes añadir un ícono mediante `icon`:

```markdown
{{</* hint type="success" icon="circle-info" */>}}
Esta información incluye un ícono.
{{</* /hint */>}}
```

{{< hint type="success" icon="circle-info" >}}
Esta información incluye un ícono.
{{< /hint >}}

También puedes proporcionar el ícono como segundo parámetro posicional:

```markdown
{{</* hint warning triangle-exclamation */>}}
Verifica los requisitos antes de continuar.
{{</* /hint */>}}
```

{{< hint warning triangle-exclamation >}}
Verifica los requisitos antes de continuar.
{{< /hint >}}

Si no se especifica `icon`, el aviso se muestra sin ícono.

## Alertas en Markdown

Hudocs también admite alertas de estilo GitHub mediante `render-blockquote.html`. Los tipos soportados son `NOTE`, `TIP`, `IMPORTANT`, `WARNING` y `CAUTION`, renderizados con íconos predeterminados y títulos localizados:

```markdown
> [!TIP]
> Consejo útil renderizado con el estilo `success`/`tip`.
```

> [!TIP]
> Consejo útil renderizado con el estilo `success`/`tip`.

## Accesibilidad

El shortcode renderiza un elemento `<aside>` con `role="note"` y calcula un nombre accesible mediante `aria-label` según el tipo de aviso (por ejemplo, `aria-label="Warning"`, o `aria-label="Note"` por defecto).

## Soporte para Markdown

El contenido del aviso se procesa mediante `.Page.RenderString`, por lo que admite Markdown, incluidos enlaces, código, texto resaltado y listas.
