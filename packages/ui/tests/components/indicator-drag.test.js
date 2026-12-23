import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flush, mountUi } from '../mount.js'

/**
 * happy-dom yerleşim yapmaz: segmentler 100px genişliğinde yan yana (0–100, 100–200, 200–300) sayılır.
 */
function stubLayout() {
  const proto = window.HTMLElement.prototype
  const rect = function rect() {
    if (this.classList?.contains('ui-segment') || this.classList?.contains('ui-tab-trigger')) {
      const siblings = Array.from(this.parentElement.children).filter((el) => el.matches('.ui-segment, .ui-tab-trigger'))
      const i = siblings.indexOf(this)
      return { left: i * 100, right: i * 100 + 100, top: 0, bottom: 40, width: 100, height: 40, x: i * 100, y: 0 }
    }
    if (this.classList?.contains('ui-selection-indicator')) {
      const x = Number(/translate3d\((-?[\d.]+)px/.exec(this.style.transform)?.[1] || 0)
      const width = parseFloat(this.style.width) || 0
      return { left: x, right: x + width, top: 0, bottom: 40, width, height: 40, x, y: 0 }
    }
    return { left: 0, right: 300, top: 0, bottom: 40, width: 300, height: 40, x: 0, y: 0 }
  }
  const spies = [
    vi.spyOn(proto, 'getBoundingClientRect').mockImplementation(rect),
    vi.spyOn(proto, 'offsetWidth', 'get').mockImplementation(function w() {
      return rect.call(this).width
    }),
    vi.spyOn(proto, 'offsetHeight', 'get').mockImplementation(() => 40),
  ]
  return () => spies.forEach((s) => s.mockRestore())
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function pointer(type, target, clientX, init = {}) {
  const event = new window.PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, pointerType: 'touch', clientX, clientY: 20, ...init })
  target.dispatchEvent(event)
}

const SegmentHost = {
  data: () => ({ value: 'a' }),
  template: `
    <ui-segment-group v-model="value" aria-label="Görünüm">
      <ui-segment value="a" label="Gün" />
      <ui-segment value="b" label="Hafta" />
      <ui-segment value="c" label="Ay" />
    </ui-segment-group>`,
}

const TabsHost = {
  data: () => ({ value: 'a' }),
  template: `
    <ui-tabs v-model="value" variant="segmented">
      <ui-tab-list aria-label="Sekmeler">
        <ui-tab-trigger value="a" label="Detaylar" />
        <ui-tab-trigger value="b" label="Hareketler" />
        <ui-tab-trigger value="c" label="Notlar" />
      </ui-tab-list>
    </ui-tabs>`,
}

describe('kayan gösterge — basılı tut / sürükle', () => {
  let restore
  beforeEach(() => {
    restore = stubLayout()
  })
  afterEach(() => {
    restore()
    document.body.innerHTML = ''
  })

  it.each([
    ['segment', SegmentHost, '.ui-segment'],
    ['sekme', TabsHost, '.ui-tab-trigger'],
  ])('%s: seçiliye basınca büyür, sürükleyince izler, bıraktığı öğe seçilir', async (_name, Host, itemSelector) => {
    const wrapper = mountUi(Host)
    await flush(40)
    const items = wrapper.element.querySelectorAll ? document.querySelectorAll(itemSelector) : []
    const indicator = document.querySelector('.ui-selection-indicator')
    expect(items).toHaveLength(3)

    pointer('pointerdown', items[0], 50)
    expect(indicator.getAttribute('data-pressed')).toBe('true')

    pointer('pointermove', window, 140)
    pointer('pointermove', window, 260)
    expect(indicator.getAttribute('data-dragging')).toBe('true')
    await wait(500)
    // Uçta sınırlanır (son öğenin merkezi) ve üstündeki öğe seçili rengi alır; seçim henüz değişmez.
    expect(indicator.style.transform).toContain('translate3d(200')
    expect(items[2].hasAttribute('data-ui-indicator-over')).toBe(true)
    expect(wrapper.vm.value).toBe('a')

    pointer('pointerup', window, 260)
    await wait(500)
    expect(wrapper.vm.value).toBe('c')
    expect(indicator.getAttribute('data-pressed')).toBeNull()
    expect(indicator.getAttribute('data-dragging')).toBeNull()
    expect(items[2].hasAttribute('data-ui-indicator-over')).toBe(false)
    expect(indicator.style.transform).toContain('translate3d(200px')
  })

  it('seçili olmayan öğede basılı tutunca gösterge oraya gelir ve bırakınca seçilir', async () => {
    const wrapper = mountUi(SegmentHost)
    await flush(40)
    const items = document.querySelectorAll('.ui-segment')
    pointer('pointerdown', items[1], 150)
    await wait(300)
    expect(document.querySelector('.ui-selection-indicator').getAttribute('data-dragging')).toBe('true')
    pointer('pointerup', window, 150)
    await wait(100)
    expect(wrapper.vm.value).toBe('b')
  })

  it('iptal edilen sürükleme (sayfa kaydırma) seçimi değiştirmez', async () => {
    const wrapper = mountUi(SegmentHost)
    await flush(40)
    const items = document.querySelectorAll('.ui-segment')
    const indicator = document.querySelector('.ui-selection-indicator')
    pointer('pointerdown', items[0], 50)
    pointer('pointermove', window, 260)
    await wait(100)
    pointer('pointercancel', window, 260)
    await wait(450)
    expect(wrapper.vm.value).toBe('a')
    expect(indicator.style.transform).toContain('translate3d(0px')
    expect(document.querySelector('[data-ui-indicator-dragging]')).toBeNull()
  })

  it('kısa dokunuş sürükleme sayılmaz; basılı durum bırakınca kalkar', async () => {
    const wrapper = mountUi(SegmentHost)
    await flush(40)
    const items = document.querySelectorAll('.ui-segment')
    const indicator = document.querySelector('.ui-selection-indicator')
    pointer('pointerdown', items[0], 50)
    pointer('pointermove', window, 52)
    pointer('pointerup', window, 52)
    await wait(400)
    expect(wrapper.vm.value).toBe('a')
    expect(indicator.getAttribute('data-pressed')).toBeNull()
  })
})
