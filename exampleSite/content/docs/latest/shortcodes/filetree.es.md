---
title: Árbol de archivos
weight: 11
---

El shortcode `filetree` representa estructuras de directorios colapsables a partir de una lista Markdown sin JavaScript.

## Uso básico

Termina los nombres de carpeta en `/`, resalta entradas con `**...**`, añade comentarios después de un espacio y agrega `[closed]` para iniciar una carpeta cerrada:

```markdown
{{</* filetree */>}}
- content/
  - _index.md
  - docs/ [closed]
    - configuration.md
- layouts/
  - **main.css** Hoja principal
- hugo.toml
{{</* /filetree */>}}
```

### Resultado

{{< filetree >}}
- content/
  - _index.md
  - docs/ [closed]
    - configuration.md
- layouts/
  - **main.css** Hoja principal
- hugo.toml
{{< /filetree >}}

## Parámetros

| Parámetro | Posición | Tipo                | Requerido | Descripción                             |
| :-------- | :------: | :------------------ | :------: | :-------------------------------------- |
| `class`   |   `0`    | {{< type string >}} |    No    | Clase CSS adicional para el contenedor. |
