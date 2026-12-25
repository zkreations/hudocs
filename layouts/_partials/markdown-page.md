# {{ partial "title" . }}
{{ with .Description }}
> {{ . }}
{{ end }}
{{- $page := . -}}
{{- with .RawContent | strings.TrimSpace }}
{{ partial "markdown-strip-shortcodes" (dict "Content" . "Page" $page) }}
{{ end -}}
