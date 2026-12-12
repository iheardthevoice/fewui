import { describe, expect, it } from 'vitest'
import { flush, mountUi } from '../mount.js'
import Stat from '../../src/components/Stat.vue'

describe('Stat', () => {
  it('seçim verilmezse aria-pressed yok', async () => {
    const wrapper = mountUi(Stat, { props: { title: 'Ciro', value: '₺1', interactive: true } })
    await flush(2)
    expect(wrapper.element.hasAttribute('aria-pressed')).toBe(false)
    expect(wrapper.element.classList.contains('ui-stat--selected')).toBe(false)
  })

  it('selected: aria-pressed ve seçili sınıf', async () => {
    const wrapper = mountUi(Stat, { props: { title: 'Gelir', value: '₺1', interactive: true, selected: true } })
    await flush(2)
    expect(wrapper.element.getAttribute('aria-pressed')).toBe('true')
    expect(wrapper.element.classList.contains('ui-stat--selected')).toBe(true)
    await wrapper.setProps({ selected: false })
    expect(wrapper.element.getAttribute('aria-pressed')).toBe('false')
  })
})
