---
title: Desplegables
weight: 9
---

El shortcode `details` genera un bloque desplegable nativo `<details>` con soporte Markdown y sin JavaScript.

## Uso básico

```markdown
{{</* details title="Ver salida de migración" */>}}
Este contenido permanece oculto hasta que se abre y admite **Markdown**, enlaces y bloques de código.
{{</* /details */>}}
```

### Resultado

{{< details title="Ver salida de migración" >}}
Este contenido permanece oculto hasta que se abre y admite **Markdown**, enlaces y bloques de código.

```bash
hugo version
```
{{< /details >}}

## Parámetros

| Parámetro | Posición | Tipo                 | Requerido | Descripción                                         |
| :-------- | :------: | :------------------- | :-------: | :-------------------------------------------------- |
| `title`   |   `0`    | {{< type string >}}  |    Sí     | Etiqueta mostrada en `<summary>`.                   |
| `open`    |    —     | {{< type boolean >}} |    No     | Inicia desplegado cuando se establece en `true`.    |
| `id`      |    —     | {{< type string >}}  |    No     | Identificador de ancla para enlaces directos.       |
| `class`   |    —     | {{< type string >}}  |    No     | Clase CSS adicional para el contenedor.             |
