function isEditing (el) {
  if (!el) return false
  const tag = el.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable
}

function initSearchLoader () {
  const configEl = document.getElementById('search-config')
  const searchBox = document.getElementById('search-box')
  if (!configEl || !searchBox) return

  let config
  try {
    config = JSON.parse(configEl.textContent)
  } catch {
    return
  }

  const { flexsearchUrl, flexsearchIntegrity, searchUrl, searchIntegrity, indexUrl } = config || {}
  if (!searchUrl) return

  let isLoading = false
  let isLoaded = false

  function loadScript (src, integrity) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = src
      if (integrity) script.integrity = integrity
      script.async = false
      script.onload = resolve
      script.onerror = reject
      document.head.appendChild(script)
    })
  }

  function preloadIndex () {
    if (!indexUrl || searchBox._indexPromise) return
    const promise = fetch(indexUrl).then((response) => {
      if (!response.ok) {
        throw new Error(`Failed to load search data: ${response.status}`)
      }
      return response.json()
    })
    promise.catch(() => {
      if (searchBox._indexPromise === promise) {
        searchBox._indexPromise = null
      }
    })
    searchBox._indexPromise = promise
  }

  async function loadSearch () {
    if (isLoaded || isLoading) return
    isLoading = true

    try {
      preloadIndex()
      const tasks = []
      if (flexsearchUrl && !window.FlexSearch) {
        tasks.push(loadScript(flexsearchUrl, flexsearchIntegrity))
      }
      tasks.push(loadScript(searchUrl, searchIntegrity))
      await Promise.all(tasks)
      isLoaded = true
    } catch (err) {
      isLoading = false
      console.error('Search load error:', err)
    }
  }

  function openSearch (fromKeyboard = false) {
    loadSearch()
    if (fromKeyboard) {
      searchBox.dataset.instant = 'true'
    }
    const searchToggle = document.querySelector('.search-toggle')
    if (searchToggle) {
      searchToggle.click()
    }
  }

  const searchToggle = document.querySelector('.search-toggle')
  if (searchToggle) {
    searchToggle.addEventListener('pointerenter', loadSearch, { once: true })
    searchToggle.addEventListener('focus', loadSearch, { once: true })
    searchToggle.addEventListener('click', loadSearch, { once: true })
  }

  searchBox.addEventListener('focusin', loadSearch, { once: true })

  document.addEventListener('keydown', (e) => {
    if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)) {
      e.preventDefault()
      openSearch(true)
      return
    }

    if (e.key === '/' && !isEditing(e.target)) {
      e.preventDefault()
      openSearch(true)
    }
  })
}

initSearchLoader()
