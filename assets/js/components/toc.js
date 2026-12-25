const TOC = document.querySelector('.toc')
const DOCS = document.querySelector('.article-body')
const VISIBLE_CLASS = 'is-visible'

function initToc () {
  if (!TOC || !DOCS) return

  const headings = Array.from(DOCS.querySelectorAll('h1[id], h2[id], h3[id], h4[id], h5[id], h6[id]'))
  const tocLinks = TOC.querySelectorAll('a')
  if (!headings.length || !tocLinks.length) return

  const tocToggle = TOC.querySelector('.toc-toggle')
  const tocCurrent = TOC.querySelector('.toc-current')
  const headerEl = document.querySelector('.header')

  const hrefMap = new Map()
  tocLinks.forEach((link) => {
    const href = link.getAttribute('href')
    if (href) hrefMap.set(href, link)
  })

  const linkMap = new Map()
  headings.forEach((heading) => {
    const link = hrefMap.get(`#${heading.id}`)
    if (link) linkMap.set(heading, link)
  })

  let headingTops = []
  let currentActiveLink = null
  let isClickScrolling = false
  let clickTimeout = null
  let scrollEndHandler = null
  let scrollTicking = false
  let resizeTicking = false
  let headerOffset = headerEl ? headerEl.offsetHeight : 0
  let docHeight = 0

  function updateHeadingTops () {
    headerOffset = headerEl ? headerEl.offsetHeight : 0
    docHeight = document.documentElement.scrollHeight
    headingTops = headings.map((h) => ({
      heading: h,
      top: h.getBoundingClientRect().top + window.scrollY
    }))
  }

  function setActiveLink (activeLink) {
    if (!activeLink || activeLink === currentActiveLink) return
    if (currentActiveLink) {
      currentActiveLink.classList.remove(VISIBLE_CLASS)
      currentActiveLink.removeAttribute('aria-current')
    }
    activeLink.classList.add(VISIBLE_CLASS)
    activeLink.setAttribute('aria-current', 'location')
    currentActiveLink = activeLink
    if (tocCurrent) tocCurrent.textContent = activeLink.textContent.trim()
  }

  function setActiveHeading (heading) {
    if (!heading) return
    setActiveLink(linkMap.get(heading))
  }

  function updateActive () {
    if (isClickScrolling) return

    const scrollY = window.scrollY
    const scrollBottom = window.innerHeight + scrollY

    if (scrollBottom >= docHeight - 10 && headingTops.length) {
      setActiveHeading(headingTops[headingTops.length - 1].heading)
      return
    }

    const scrollPosition = scrollY + headerOffset
    let activeHeading = null

    for (let i = headingTops.length - 1; i >= 0; i--) {
      if (scrollPosition >= headingTops[i].top) {
        activeHeading = headingTops[i].heading
        break
      }
    }

    if (!activeHeading && headingTops.length) {
      activeHeading = headingTops[0].heading
    }

    setActiveHeading(activeHeading)
  }

  function onScroll () {
    if (isClickScrolling) return

    if (!scrollTicking) {
      requestAnimationFrame(() => {
        updateActive()
        scrollTicking = false
      })
      scrollTicking = true
    }
  }

  function scheduleRecalc () {
    if (resizeTicking) return
    resizeTicking = true
    requestAnimationFrame(() => {
      updateHeadingTops()
      updateActive()
      resizeTicking = false
    })
  }

  TOC.addEventListener('click', (e) => {
    const link = e.target.closest('a')
    if (!link) return

    isClickScrolling = true
    clearTimeout(clickTimeout)
    if (scrollEndHandler) {
      window.removeEventListener('scrollend', scrollEndHandler)
      scrollEndHandler = null
    }

    setActiveLink(link)
    if (tocToggle && tocToggle.classList.contains('is-active')) {
      tocToggle.click()
    }

    const onScrollEnd = () => {
      isClickScrolling = false
      clearTimeout(clickTimeout)
      if (scrollEndHandler) {
        window.removeEventListener('scrollend', scrollEndHandler)
        scrollEndHandler = null
      }
      updateActive()
    }

    if ('onscrollend' in window) {
      scrollEndHandler = onScrollEnd
      window.addEventListener('scrollend', onScrollEnd, { once: true })
    }
    clickTimeout = setTimeout(onScrollEnd, 1000)
  })

  updateHeadingTops()
  updateActive()

  window.addEventListener('scroll', onScroll, { passive: true })

  if (typeof ResizeObserver === 'function') {
    const observer = new ResizeObserver(scheduleRecalc)
    observer.observe(DOCS)
    if (headerEl) observer.observe(headerEl)
  } else {
    window.addEventListener('resize', scheduleRecalc, { passive: true })
    window.addEventListener('load', scheduleRecalc, { once: true })
  }
}

initToc()
