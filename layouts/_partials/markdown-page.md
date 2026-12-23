# {{ partial "title" . }}
{{ with .Description }}
> {{ . }}
{{ end }}
{{- with .RawContent | strings.TrimSpace }}
{{ . }}
{{ end -}}
