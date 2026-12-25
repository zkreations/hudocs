function initTabsSync () {
  const groups = document.querySelectorAll('.tabs[data-tab-sync]')
  if (groups.length === 0) return

  const bySyncKey = new Map()
  groups.forEach((group) => {
    const syncKey = group.dataset.tabSync
    if (!syncKey) return
    if (!bySyncKey.has(syncKey)) bySyncKey.set(syncKey, [])
    bySyncKey.get(syncKey).push(group)
  })

  const selectMatching = (syncKey, tabKey, sourceGroup) => {
    const list = bySyncKey.get(syncKey)
    if (!list) return
    list.forEach((group) => {
      if (group === sourceGroup) return
      const match = Array.from(group.querySelectorAll(':scope > .tab-toggle[data-tab-key]'))
        .find((input) => input.dataset.tabKey === tabKey)
      if (match && !match.checked) {
        match.checked = true
      }
    })
  }

  bySyncKey.forEach((_, syncKey) => {
    try {
      const saved = localStorage.getItem(`hudocs:tab-sync:${syncKey}`)
      if (saved) selectMatching(syncKey, saved, null)
    } catch {}
  })

  document.addEventListener('change', (e) => {
    const input = e.target.closest('.tabs[data-tab-sync] > .tab-toggle[data-tab-key]')
    if (!input || !input.checked) return
    const group = input.closest('.tabs[data-tab-sync]')
    if (!group) return
    const syncKey = group.dataset.tabSync
    const tabKey = input.dataset.tabKey
    if (!syncKey || !tabKey) return
    try {
      localStorage.setItem(`hudocs:tab-sync:${syncKey}`, tabKey)
    } catch {}
    selectMatching(syncKey, tabKey, group)
  })
}

initTabsSync()
