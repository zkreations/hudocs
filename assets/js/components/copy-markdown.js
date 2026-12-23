import { setCopyFeedback } from './copy-feedback'

const cache = new Map()
const resolved = new Map()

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
  setCopyFeedback(button, button.closest('.dropdown')?.querySelector('[data-copy-status]'), ok, {
    copiedLabel: button.dataset.copiedLabel || 'Copied!',
    errorLabel: button.dataset.errorLabel || 'Failed to copy!',
    titleEl: button.querySelector('.list-item-title'),
    defaultTitle: button.dataset.copyLabel || ''
  })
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
