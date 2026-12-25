const timers = new WeakMap()
let lastMessage = ''

function announce (status, message) {
  if (!status) return
  let output = message
  if (output === lastMessage) output += '\u00A0'
  lastMessage = output
  status.textContent = ''
  requestAnimationFrame(() => {
    status.textContent = output
  })
}

export function setCopyFeedback (button, status, ok, options = {}) {
  const {
    copiedLabel = 'Copied!',
    errorLabel = 'Failed to copy!',
    titleEl = null,
    defaultTitle = '',
    defaultAriaLabel = ''
  } = options
  const message = ok ? copiedLabel : errorLabel

  clearTimeout(timers.get(button))
  button.dataset.state = ok ? 'copied' : 'error'
  if (titleEl) titleEl.textContent = message
  if (defaultAriaLabel) button.setAttribute('aria-label', message)
  announce(status, message)

  timers.set(button, setTimeout(() => {
    delete button.dataset.state
    if (titleEl && defaultTitle) titleEl.textContent = defaultTitle
    if (defaultAriaLabel) button.setAttribute('aria-label', defaultAriaLabel)
    if (status) status.textContent = ''
  }, 2000))
}
