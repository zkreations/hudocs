const article = document.querySelector('article') || document.querySelector('main') || document.body
const timers = new WeakMap()
let lastMessage = ''

function readI18n () {
  const i18nAttr = article ? article.getAttribute('data-i18n') : null
  if (!i18nAttr) return {}
  try {
    return JSON.parse(i18nAttr)
  } catch {
    return {}
  }
}

function announce (status, ok, i18n) {
  if (!status) return
  let message = ok ? (i18n.copied || 'Copied!') : (i18n.error || 'Error')
  if (message === lastMessage) message += '\u00A0'
  lastMessage = message
  status.textContent = ''
  requestAnimationFrame(() => {
    status.textContent = message
  })
}

function setFeedback (button, status, ok, i18n, defaultLabel) {
  clearTimeout(timers.get(button))
  button.dataset.state = ok ? 'copied' : 'error'
  if (defaultLabel) {
    button.setAttribute('aria-label', ok ? (i18n.copied || 'Copied!') : (i18n.error || 'Error'))
  }
  announce(status, ok, i18n)
  timers.set(button, setTimeout(() => {
    delete button.dataset.state
    if (defaultLabel) button.setAttribute('aria-label', defaultLabel)
    if (status) status.textContent = ''
  }, 2000))
}

function extractCodeText (container) {
  const code = container.querySelector('.lntable td:last-child code') || container.querySelector('pre > code')
  if (!code) return ''
  if (!code.querySelector('.ln')) return code.textContent
  const clone = code.cloneNode(true)
  clone.querySelectorAll('.ln').forEach((ln) => ln.remove())
  return clone.textContent
}

function initCopyButtons () {
  if (!article) return
  const i18n = readI18n()

  article.addEventListener('click', (e) => {
    const codeBtn = e.target.closest('[data-copy-code]')
    if (codeBtn) {
      const container = codeBtn.closest('.code-block')
      if (!container) return
      const highlight = container.querySelector('.highlight')
      if (!highlight) return
      const status = container.querySelector('.code-header > [data-copy-status]')
      const defaultLabel = codeBtn.dataset.copyLabel || codeBtn.getAttribute('aria-label') || ''
      if (!codeBtn.dataset.copyLabel) codeBtn.dataset.copyLabel = defaultLabel
      const text = extractCodeText(highlight)
      if (!text || !navigator.clipboard) {
        setFeedback(codeBtn, status, false, i18n, defaultLabel)
        return
      }
      navigator.clipboard.writeText(text)
        .then(() => setFeedback(codeBtn, status, true, i18n, defaultLabel))
        .catch(() => setFeedback(codeBtn, status, false, i18n, defaultLabel))
      return
    }

    const promptBtn = e.target.closest('[data-copy-prompt]')
    if (promptBtn) {
      const wrapper = promptBtn.closest('.prompt')
      const code = wrapper ? wrapper.querySelector('.prompt-body > code') : null
      const status = wrapper ? wrapper.querySelector('[data-copy-status]') : null
      const defaultLabel = promptBtn.dataset.copyLabel || promptBtn.getAttribute('aria-label') || ''
      if (!promptBtn.dataset.copyLabel) promptBtn.dataset.copyLabel = defaultLabel
      const text = code ? code.textContent : ''
      if (!text || !navigator.clipboard) {
        setFeedback(promptBtn, status, false, i18n, defaultLabel)
        return
      }
      navigator.clipboard.writeText(text)
        .then(() => setFeedback(promptBtn, status, true, i18n, defaultLabel))
        .catch(() => setFeedback(promptBtn, status, false, i18n, defaultLabel))
      return
    }

    const textBtn = e.target.closest('[data-copy-text]')
    if (textBtn) {
      const status = textBtn.closest('.dropdown')?.querySelector('[data-copy-status]') || textBtn.closest('.prompt-header')?.querySelector('[data-copy-status]') || textBtn.parentElement?.querySelector('[data-copy-status]')
      const text = textBtn.dataset.copyText || ''
      const title = textBtn.querySelector('.list-item-title')
      const defaultTitle = textBtn.dataset.copyLabel || ''
      const okLabel = textBtn.dataset.copiedLabel || i18n.copied || 'Copied!'
      const errLabel = textBtn.dataset.errorLabel || i18n.error || 'Error'
      const localI18n = { copied: okLabel, error: errLabel }

      const applyLabel = (ok) => {
        if (title) title.textContent = ok ? okLabel : errLabel
        setFeedback(textBtn, status, ok, localI18n)
        if (title && defaultTitle) {
          clearTimeout(textBtn._titleTimer)
          textBtn._titleTimer = setTimeout(() => {
            title.textContent = defaultTitle
          }, 2000)
        }
      }

      if (!text || !navigator.clipboard) {
        applyLabel(false)
        return
      }
      navigator.clipboard.writeText(text)
        .then(() => applyLabel(true))
        .catch(() => applyLabel(false))
    }
  })
}

initCopyButtons()
