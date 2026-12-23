/**
 * Kayan göstergenin basılı tut / sürükle davranışı (Liquid Glass) — `selection-indicator.js` kullanır.
 *
 * Akıcılık kuralları:
 * - Ölçü basışta bir kez alınır; `pointermove` yalnız parmak konumunu saklar.
 * - Konum, genişlik ve büyüme kare başına bir kez doğrudan öğeye yazılır; bileşen yeniden çizilmez.
 * - Oturma `transform` üzerinde Web Animations ile çalışır (compositor) ve öğenin `click`'i ondan sonra
 *   gönderilir: seçimin açtığı ekran ana iş parçacığını meşgul etse de hareket takılmaz.
 */
const DRAG_START_PX = 6
const VERTICAL_CANCEL_PX = 10
/** Seçili olmayan öğede bu kadar basılı tutunca gösterge parmağın altına gelir. */
const HOLD_LIFT_MS = 140
/** Göstergenin tutulduğu nokta ile merkezi arasındaki fark bu sabitle erir. */
const GRAB_DECAY_MS = 80
const SETTLE_MS = 340
const SETTLE_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'
/** Seçim (ör. rota) bu sürede gelmezse gösterge gerçek seçiliye döner. */
const SELECTION_TIMEOUT_MS = 1500
/** Toplam büyüme (px). Kaydırılan şerit kırptığı için iç boşluğunu aşmaz. */
const GROW = { x: 12, y: 10 }
const GROW_CLIPPED = { x: 6, y: 6 }
const SPRING = { stiffness: 460, damping: 30 }
const EDGE_SCROLL_ZONE = 40
const EDGE_SCROLL_SPEED = 0.5

const clamp = (v, min, max) => Math.min(Math.max(v, min), max)

function prefersReducedMotion() {
  return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)
}

/** Yatayda taşan en yakın kaydırma kabı (kök dahil). Pay: büyüyen gösterge `scrollWidth`'i az artırır. */
export function horizontalScroller(root) {
  let node = root
  for (let depth = 0; node && depth < 3; depth += 1) {
    const { overflowX } = getComputedStyle(node)
    if ((overflowX === 'auto' || overflowX === 'scroll') && node.scrollWidth > node.clientWidth + 6) return node
    node = node.parentElement
  }
  return null
}

/**
 * @param {object} host
 * @param {() => HTMLElement} host.root
 * @param {() => HTMLElement} host.indicator
 * @param {() => HTMLElement[]} host.items seçilebilir öğeler
 * @param {(el: HTMLElement) => boolean} host.isSelected
 * @param {(el: HTMLElement) => object} host.measure öğenin göstergedeki ölçüsü
 * @param {(rect: object, from: object, duration: number) => void} host.commit yeni konumu bileşen durumuna yazar
 *   (animasyonsuz); `from` bırakıldığı andaki görünen konum
 * @param {() => void} host.sync gerçek seçiliye kaydırarak dön
 */
export function createIndicatorDrag(host) {
  /** Basış / sürükleme durumu. */
  let press = null
  /** Bırakıldı, seçimin gelmesi bekleniyor: `{ from, item }`. */
  let hold = null
  let frame = 0
  let holdTimer = 0
  let settleTimer = 0
  let clickTimer = 0
  let pendingClick = null
  let animations = []
  let stopSwallow = null

  function setOver(item) {
    if (press && press.over === item) return
    host.root()?.querySelectorAll('[data-ui-indicator-over]').forEach((el) => el.removeAttribute('data-ui-indicator-over'))
    item?.setAttribute('data-ui-indicator-over', '')
    if (press) press.over = item
  }

  function clearHold() {
    clearTimeout(holdTimer)
    hold = null
    setOver(null)
    host.root()?.removeAttribute('data-ui-indicator-dragging')
  }

  /** Oturma bitti (veya kesildi): CSS geçişleri yeniden devrede. */
  function finishSettle() {
    clearTimeout(settleTimer)
    settleTimer = 0
    for (const a of animations) a.cancel()
    animations = []
    const el = host.indicator()
    el?.removeAttribute('data-dragging')
    el?.removeAttribute('data-pressed')
    if (el?.firstElementChild) el.firstElementChild.style.transform = ''
    host.root()?.removeAttribute('data-ui-indicator-pressed')
  }

  function flushClick() {
    cancelAnimationFrame(clickTimer)
    clearTimeout(clickTimer)
    const target = pendingClick
    pendingClick = null
    target?.click()
  }

  function onMove(event) {
    if (!press || event.pointerId !== press.pointerId) return
    press.x = event.clientX
    if (press.active) return
    const dx = event.clientX - press.startX
    const dy = event.clientY - press.startY
    if (Math.abs(dy) > VERTICAL_CANCEL_PX && Math.abs(dy) > Math.abs(dx)) {
      release(null)
      return
    }
    if (Math.abs(dx) >= DRAG_START_PX && Math.abs(dx) >= Math.abs(dy)) lift()
  }

  function onUp(event) {
    if (!press || event.pointerId !== press.pointerId) return
    press.x = event.clientX
    release(event.type === 'pointerup' && press.active ? itemAt(fingerLocal()) : null)
  }

  function prevent(event) {
    event.preventDefault()
  }

  function listen(on) {
    const method = on ? 'addEventListener' : 'removeEventListener'
    window[method]('pointermove', onMove, { passive: true })
    window[method]('pointerup', onUp)
    window[method]('pointercancel', onUp)
    host.root()?.[method]('dragstart', prevent)
    host.root()?.[method]('contextmenu', prevent)
  }

  function start(event) {
    if (press) return
    stopSwallow?.()
    const root = host.root()
    const indicator = host.indicator()
    const items = host.items()
    const item = items.find((el) => el.contains(event.target))
    if (!root || !indicator || !item) return
    const selected = hold ? hold.item === item : host.isSelected(item)
    const scroller = horizontalScroller(root)
    if (scroller && !selected) return
    if (pendingClick) flushClick()

    const rootRect = root.getBoundingClientRect()
    const scale = root.offsetWidth > 0 ? rootRect.width / root.offsetWidth || 1 : 1
    const scrollerRect = scroller?.getBoundingClientRect()
    press = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      x: event.clientX,
      active: false,
      over: undefined,
      scroller,
      scrollerLeft: scrollerRect?.left,
      scrollerRight: scrollerRect?.right,
      scrollStart: scroller?.scrollLeft || 0,
      scale,
      // Ekran → kapsayıcı koordinatı; kaydırma farkı `fingerLocal` içinde eklenir.
      origin: rootRect.left + root.clientLeft * scale - root.scrollLeft * scale,
      stops: items
        .map((el) => ({ el, rect: host.measure(el) }))
        .map(({ el, rect }) => ({ el, rect, center: rect.x + rect.width / 2 }))
        .sort((a, b) => a.center - b.center),
      grow: 0,
      growV: 0,
      growPx: scroller ? GROW_CLIPPED : GROW,
      reduced: prefersReducedMotion(),
      center: 0,
      width: 0,
      speed: 0,
      offset: 0,
      last: 0,
      timer: 0,
    }
    listen(true)
    if (selected) grab()
    else press.timer = setTimeout(lift, HOLD_LIFT_MS)
  }

  /** Gösterge basılı görünür: büyümeye başlar. */
  function grab() {
    host.indicator()?.setAttribute('data-pressed', 'true')
    // Taşmayan şerit basılıyken kırpmaz: büyüyen gösterge dışına taşabilir.
    if (!press.scroller) host.root()?.setAttribute('data-ui-indicator-pressed', 'true')
    if (!frame) {
      press.last = performance.now()
      frame = requestAnimationFrame(tick)
    }
  }

  /** Gösterge parmağa bağlanır. */
  function lift() {
    if (!press || press.active) return
    clearTimeout(press.timer)
    const el = host.indicator()
    const root = host.root()
    if (!el || !root) return
    // Görünen konum (süren kayma dahil) — bağlanırken zıplamaz.
    const r = el.getBoundingClientRect()
    const left = toLocal(r.left)
    const right = toLocal(r.right)
    for (const a of animations) a.cancel()
    animations = []
    clearTimeout(settleTimer)
    clearTimeout(holdTimer)
    hold = null
    press.active = true
    press.center = (left + right) / 2
    press.width = right - left
    press.y = press.stops[0].rect.y
    press.offset = press.reduced ? 0 : press.center - fingerLocal()
    el.setAttribute('data-dragging', 'true')
    root.setAttribute('data-ui-indicator-dragging', 'true')
    write(el)
    setOver(itemAt(fingerLocal()))
    grab()
  }

  function toLocal(clientX) {
    const scrolled = press.scroller ? press.scroller.scrollLeft - press.scrollStart : 0
    return (clientX - press.origin) / press.scale + scrolled
  }

  function fingerLocal() {
    return toLocal(press.x)
  }

  function itemAt(x) {
    let best = null
    let bestDistance = Infinity
    for (const { el, rect } of press.stops) {
      const distance = Math.max(rect.x - x, x - (rect.x + rect.width), 0)
      if (distance < bestDistance) {
        bestDistance = distance
        best = el
      }
    }
    return best
  }

  /** Genişlik iki komşu öğe arasında konuma göre karışır — ayrı bir geçiş gerekmez. */
  function widthAt(center) {
    const { stops } = press
    const next = stops.findIndex((s) => s.center >= center)
    if (next === 0) return stops[0].rect.width
    if (next === -1) return stops[stops.length - 1].rect.width
    const a = stops[next - 1]
    const b = stops[next]
    const t = (center - a.center) / (b.center - a.center || 1)
    return a.rect.width + (b.rect.width - a.rect.width) * t
  }

  function autoScroll(dt) {
    const { scroller, x, scrollerLeft, scrollerRight } = press
    if (!scroller) return
    const before = scrollerLeft + EDGE_SCROLL_ZONE - x
    const after = x - (scrollerRight - EDGE_SCROLL_ZONE)
    const depth = clamp(Math.max(before, after) / EDGE_SCROLL_ZONE, 0, 1)
    if (depth > 0) scroller.scrollLeft += (before > after ? -1 : 1) * depth * EDGE_SCROLL_SPEED * dt
  }

  function tick(now) {
    frame = 0
    const el = host.indicator()
    if (!press || !el) return
    const dt = clamp(now - press.last, 1, 32)
    press.last = now
    if (!press.reduced) {
      const s = dt / 1000
      press.growV += ((1 - press.grow) * SPRING.stiffness - press.growV * SPRING.damping) * s
      press.grow += press.growV * s
    }
    if (press.active) {
      autoScroll(dt)
      press.offset *= Math.exp(-dt / GRAB_DECAY_MS)
      const finger = fingerLocal()
      const { stops } = press
      const center = clamp(finger + press.offset, stops[0].center, stops[stops.length - 1].center)
      const speed = Math.abs(center - press.center) / dt
      press.speed += (speed - press.speed) * (1 - Math.exp(-dt / 70))
      press.center = center
      const width = widthAt(center)
      press.width += (width - press.width) * (1 - Math.exp(-dt / 40))
      setOver(itemAt(finger))
    }
    write(el)
    frame = requestAnimationFrame(tick)
  }

  function fillScale() {
    const width = press.width || press.stops[0].rect.width
    const height = press.stops[0].rect.height || 1
    const stretch = press.reduced ? 0 : Math.min(press.speed * 0.05, 0.07)
    const x = 1 + (press.grow * press.growPx.x) / (width || 1) + (press.scroller ? 0 : stretch)
    const y = 1 + (press.grow * press.growPx.y) / height - stretch / 2
    return `scale(${x.toFixed(4)}, ${y.toFixed(4)})`
  }

  function write(el) {
    if (press.active) {
      el.style.width = `${press.width.toFixed(2)}px`
      el.style.transform = `translate3d(${(press.center - press.width / 2).toFixed(2)}px, ${press.y}px, 0)`
    }
    if (el.firstElementChild) el.firstElementChild.style.transform = fillScale()
  }

  function swallowNativeClick() {
    const root = host.root()
    const swallow = (event) => {
      // Yalnız tarayıcının sürükleme sonrası gönderdiği tıklama; aşağıdaki `click()` geçer.
      if (!event.isTrusted) return
      event.preventDefault()
      event.stopPropagation()
    }
    const timer = setTimeout(() => stopSwallow?.(), 300)
    stopSwallow = () => {
      clearTimeout(timer)
      root?.removeEventListener('click', swallow, { capture: true })
      stopSwallow = null
    }
    root?.addEventListener('click', swallow, { capture: true })
  }

  /** `target` yoksa gösterge gerçek seçiliye döner. */
  function release(target) {
    const p = press
    const el = host.indicator()
    listen(false)
    clearTimeout(p.timer)
    cancelAnimationFrame(frame)
    frame = 0
    if (!el || (!p.active && !el.hasAttribute('data-pressed'))) {
      press = null
      return
    }
    const fill = el.firstElementChild
    const fromFill = fillScale()
    const duration = p.reduced ? 0 : SETTLE_MS
    const animate = (node, from, to) => {
      if (duration && node?.animate) {
        animations.push(node.animate([{ transform: from }, { transform: to }], { duration, easing: SETTLE_EASE }))
      }
    }

    if (p.active) {
      const selected = p.stops.find((s) => host.isSelected(s.el))
      const stop = p.stops.find((s) => s.el === target) || selected || p.stops[0]
      const { rect } = stop
      const from = `translate3d(${p.center - p.width / 2}px, ${p.y}px, 0) scaleX(${p.width / (rect.width || 1)})`
      const to = `translate3d(${rect.x}px, ${rect.y}px, 0) scaleX(1)`
      el.style.width = `${rect.width}px`
      el.style.transform = `translate3d(${rect.x}px, ${rect.y}px, 0)`
      animate(el, from, to)
      setOver(stop.el)
      press = null
      host.commit(rect, { ...rect, x: p.center - p.width / 2, width: p.width }, duration)
      if (target) swallowNativeClick()
      if (target && !host.isSelected(target)) {
        hold = { from: selected?.el || null, item: target }
        const popup = target.hasAttribute('aria-haspopup')
        holdTimer = setTimeout(() => {
          clearHold()
          host.sync()
        }, popup ? SETTLE_MS : SELECTION_TIMEOUT_MS)
        pendingClick = target
        // Oturma animasyonu başlasın, sonra seçim: ağır ekran açılışı hareketi bölmez.
        clickTimer = requestAnimationFrame(() => {
          clickTimer = setTimeout(flushClick, 0)
        })
      } else {
        clearHold()
      }
    }
    press = null
    if (fill) fill.style.transform = ''
    animate(fill, fromFill, 'scale(1)')
    settleTimer = setTimeout(finishSettle, duration)
  }

  return {
    start,
    /** Sürüklenirken veya bırakılan öğenin seçimi beklenirken ölçüm göstergeyi yerinden oynatmaz. */
    blocks(selected) {
      if (press?.active) return true
      if (!hold) return false
      if (selected === hold.from) return true
      const arrived = selected === hold.item
      clearHold()
      if (!arrived) finishSettle()
      return false
    },
    destroy() {
      if (press) {
        clearTimeout(press.timer)
        listen(false)
      }
      cancelAnimationFrame(frame)
      frame = 0
      press = null
      stopSwallow?.()
      // Şerit kaldırıldı: bekleyen seçim artık geçersiz.
      cancelAnimationFrame(clickTimer)
      clearTimeout(clickTimer)
      pendingClick = null
      clearHold()
      finishSettle()
    },
  }
}
