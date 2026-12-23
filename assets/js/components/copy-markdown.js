const cache = new Map()
const resolved = new Map()
const timers = new WeakMap()
let lastMessage = ''

function fetchMarkdown (url) {
  if (!cache.has(url)) {
    const promise = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(res.statusText)
        return res.text()
      })
      .then((text) => {
        resolved.set(url, text)
        return text
      })
      .catch((err) => {
        cache.delete(url)
        resolved.delete(url)
        throw err
      })
    cache.set(url, promise)
  }
  return cache.get(url)
}

function report (button, ok) {
  const title = button.querySelector('.list-item-title')
  const status = button.closest('.dropdown')?.querySelector('[data-copy-status]')
  const defaultLabel = button.dataset.copyLabel || ''
  let message = ok ? (button.dataset.copiedLabel || 'Copied!') : (button.dataset.errorLabel || 'Failed to copy!')

  clearTimeout(timers.get(button))
  button.dataset.state = ok ? 'copied' : 'error'
  if (title) title.textContent = message

  if (status) {
    if (message === lastMessage) message += '\u00A0'
    lastMessage = message
    status.textContent = ''
    requestAnimationFrame(() => {
      status.textContent = message
    })
  }

  timers.set(button, setTimeout(() => {
    delete button.dataset.state
    if (title && defaultLabel) title.textContent = defaultLabel
    if (status) status.textContent = ''
  }, 2000))
}

async function copyMarkdown (button) {
  const url = button.dataset.copyMarkdown
  if (!url || !navigator.clipboard) {
    report(button, false)
    return
  }

  try {
    if (resolved.has(url)) {
      await navigator.clipboard.writeText(resolved.get(url))
    } else if (typeof ClipboardItem !== 'undefined' && navigator.clipboard.write) {
      const item = new ClipboardItem({
        'text/plain': fetchMarkdown(url).then((text) => new Blob([text], { type: 'text/plain' }))
      })
      await navigator.clipboard.write([item])
    } else {
      const text = await fetchMarkdown(url)
      await navigator.clipboard.writeText(text)
    }
    report(button, true)
  } catch {
    report(button, false)
  }
}

function initCopyMarkdown () {
  const trigger = document.querySelector('[data-outside="article-ai-dropdown"]')
  const button = document.querySelector('[data-copy-markdown]')
  if (!button) return

  const prefetch = () => {
    fetchMarkdown(button.dataset.copyMarkdown).catch(() => {})
  }

  if (trigger) {
    trigger.addEventListener('pointerenter', prefetch, { once: true })
    trigger.addEventListener('focus', prefetch, { once: true })
    trigger.addEventListener('click', prefetch, { once: true })
  }

  button.addEventListener('click', () => {
    copyMarkdown(button)
  })
}

initCopyMarkdown()
