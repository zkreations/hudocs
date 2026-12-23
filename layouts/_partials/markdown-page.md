# {{ partial "title" . }}
{{ with .Description }}
> {{ . }}
{{ end }}
{{- with .RawContent | strings.TrimSpace }}
{{ partial "markdown-strip-shortcodes" . }}
{{ end -}}
