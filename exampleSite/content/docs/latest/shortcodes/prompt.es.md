---
title: Prompts
weight: 10
---

El shortcode `prompt` muestra instrucciones copiables para asistentes de IA y agentes de programación, complementando el menú contextual de IA del artículo.

## Uso básico

```markdown
{{</* prompt title="Configurar Hudocs con un agente" actions="copy,chatgpt,claude" */>}}
Lee https://hudocs.com/llms.txt e instala Hudocs mediante Hugo Modules.
Verifica que `hugo version` sea >= 0.164.0.
{{</* /prompt */>}}
```

### Resultado

{{< prompt title="Configurar Hudocs con un agente" actions="copy,chatgpt,claude" >}}
Lee https://hudocs.com/llms.txt e instala Hudocs mediante Hugo Modules.
Verifica que `hugo version` sea >= 0.164.0.
{{< /prompt >}}

## Prompt colapsable

Usa `collapsed=true` para mantener prompts extensos plegados dentro de un bloque `<details>` nativo sin ocultar la cabecera ni las acciones:

```markdown
{{</* prompt title="Migrar proyecto a v3" collapsed=true */>}}
Lee https://hudocs.com/llms.txt y migra este repositorio a Hudocs v3.
Actualiza la ruta del módulo en `hugo.toml` y convierte los tokens SCSS a CSS nativo.
{{</* /prompt */>}}
```

### Resultado

{{< prompt title="Migrar proyecto a v3" collapsed=true >}}
Lee https://hudocs.com/llms.txt y migra este repositorio a Hudocs v3.
Actualiza la ruta del módulo en `hugo.toml` y convierte los tokens SCSS a CSS nativo.
{{< /prompt >}}

## Parámetros

| Parámetro   | Posición | Tipo                 | Requerido | Descripción                                                                           |
| :---------- | :------: | :------------------- | :-------: | :------------------------------------------------------------------------------------ |
| `title`     |   `0`    | {{< type string >}}  |    No     | Título de cabecera. Por defecto usa `"Prompt"` traducido.                             |
| `actions`   |    —     | {{< type string >}}  |    No     | Acciones separadas por comas (`copy`, `chatgpt`, `claude`). Default: `copy,chatgpt,claude`. |
| `collapsed` |    —     | {{< type boolean >}} |    No     | Envuelve el cuerpo del prompt en un bloque `<details>` colapsable.                    |
| `class`     |    —     | {{< type string >}}  |    No     | Clase CSS adicional para el contenedor.                                               |

Las acciones externas (`chatgpt`, `claude`) y el desplegable de IA respetan `params.docs_ai`, `params.docs_chatgpt` y `params.docs_claude`.
