const ACTIVE_CLASS = 'is-active'
let activeTrigger = null
let activeTarget = null

function deactivateAll (restoreFocus = false) {
  if (!activeTrigger && !activeTarget) return

  const triggerToFocus = (restoreFocus && activeTrigger) ? activeTrigger : null

  if (activeTrigger) {
    activeTrigger.classList.remove(ACTIVE_CLASS)
    activeTrigger.setAttribute('aria-expanded', 'false')
    activeTrigger = null
  }
  if (activeTarget) {
    activeTarget.classList.remove(ACTIVE_CLASS)
    activeTarget = null
  }

  if (triggerToFocus) {
    triggerToFocus.focus()
  }
}

function initOutside () {
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-outside]')
    const closeBtn = e.target.closest('[data-close]')

    if (closeBtn) {
      deactivateAll(true)
      return
    }

    if (trigger) {
      const target = document.getElementById(trigger.dataset.outside)
      if (!target) return

      const wasActive = target === activeTarget || target.classList.contains(ACTIVE_CLASS)
      if (e.detail > 0) {
        delete target.dataset.instant
      } else if (target.classList.contains('search')) {
        target.dataset.instant = 'true'
      }
      deactivateAll()

      if (!wasActive) {
        trigger.classList.add(ACTIVE_CLASS)
        trigger.setAttribute('aria-expanded', 'true')
        target.classList.add(ACTIVE_CLASS)
        activeTrigger = trigger
        activeTarget = target
        const input = target.querySelector('[data-dialog] input, input:not([type="checkbox"], [type="radio"], [type="hidden"])')
        if (input) input.focus()
      }
      return
    }

    if (!activeTrigger && !activeTarget) return

    const hitArea = activeTarget ? (activeTarget.querySelector('[data-dialog]') || activeTarget) : null
    const clickedInside = (hitArea && hitArea.contains(e.target)) || (activeTrigger && activeTrigger.contains(e.target))

    if (!clickedInside || (activeTarget && activeTarget.classList.contains('dropdown') && e.target.closest('a[href], button[data-theme]'))) {
      deactivateAll()
    }
  })

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (activeTarget && activeTarget.classList.contains('search')) {
        activeTarget.dataset.instant = 'true'
      }
      deactivateAll(true)
      return
    }

    if (e.key === 'Tab' && activeTarget && (activeTarget.getAttribute('role') === 'dialog' || activeTarget.querySelector('[data-dialog]'))) {
      const focusables = Array.from(activeTarget.querySelectorAll('a[href]:not([tabindex="-1"]), button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (e.shiftKey) {
        if (document.activeElement === first || !activeTarget.contains(document.activeElement)) {
          e.preventDefault()
          last.focus()
        }
      } else {
        if (document.activeElement === last || !activeTarget.contains(document.activeElement)) {
          e.preventDefault()
          first.focus()
        }
      }
    }
  })
}

initOutside()