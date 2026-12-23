import { setCopyFeedback } from './copy-feedback'

const article = document.querySelector('article') || document.querySelector('main') || document.body

function readI18n () {
  const i18nAttr = article ? article.getAttribute('data-i18n') : null
  if (!i18nAttr) return {}
  try {
    return JSON.parse(i18nAttr)
  } catch {
    return {}
  }
}

function extractCodeText (container) {
  const code = container.querySelector('.lntable td:last-child code') || container.querySelector('pre > code')
  if (!code) return ''
  if (!code.querySelector('.ln')) return code.textContent
  const clone = code.cloneNode(true)
  clone.querySelectorAll('.ln').forEach((ln) => ln.remove())
  return clone.textContent
}

function writeWithFeedback (text, button, status, options) {
  if (!text || !navigator.clipboard) {
    setCopyFeedback(button, status, false, options)
    return
  }
  navigator.clipboard.writeText(text)
    .then(() => setCopyFeedback(button, status, true, options))
    .catch(() => setCopyFeedback(button, status, false, options))
}

function initCopyButtons () {
  if (!article) return
  const i18n = readI18n()
  const baseOptions = {
    copiedLabel: i18n.copied || 'Copied!',
    errorLabel: i18n.error || 'Error'
  }

  article.addEventListener('click', (e) => {
    const codeBtn = e.target.closest('[data-copy-code]')
    if (codeBtn) {
      const container = codeBtn.closest('.code-block')
      const highlight = container ? container.querySelector('.highlight') : null
      if (!highlight) return
      const status = container.querySelector('.code-header > [data-copy-status]')
      const defaultAriaLabel = codeBtn.dataset.copyLabel || codeBtn.getAttribute('aria-label') || ''
      if (!codeBtn.dataset.copyLabel) codeBtn.dataset.copyLabel = defaultAriaLabel
      writeWithFeedback(extractCodeText(highlight), codeBtn, status, { ...baseOptions, defaultAriaLabel })
      return
    }

    const promptBtn = e.target.closest('[data-copy-prompt]')
    if (promptBtn) {
      const wrapper = promptBtn.closest('.prompt')
      const code = wrapper ? wrapper.querySelector('.prompt-body > code') : null
      const status = wrapper ? wrapper.querySelector('[data-copy-status]') : null
      const defaultAriaLabel = promptBtn.dataset.copyLabel || promptBtn.getAttribute('aria-label') || ''
      if (!promptBtn.dataset.copyLabel) promptBtn.dataset.copyLabel = defaultAriaLabel
      writeWithFeedback(code ? code.textContent : '', promptBtn, status, { ...baseOptions, defaultAriaLabel })
      return
    }

    const textBtn = e.target.closest('[data-copy-text]')
    if (textBtn) {
      const status = textBtn.closest('.dropdown')?.querySelector('[data-copy-status]')
        || textBtn.closest('.prompt-header')?.querySelector('[data-copy-status]')
        || textBtn.parentElement?.querySelector('[data-copy-status]')
      writeWithFeedback(textBtn.dataset.copyText || '', textBtn, status, {
        copiedLabel: textBtn.dataset.copiedLabel || baseOptions.copiedLabel,
        errorLabel: textBtn.dataset.errorLabel || baseOptions.errorLabel,
        titleEl: textBtn.querySelector('.list-item-title'),
        defaultTitle: textBtn.dataset.copyLabel || ''
      })
    }
  })
}

initCopyButtons()
