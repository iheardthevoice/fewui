import { describe, expect, it } from 'vitest'
import { flush, mountUi } from '../mount.js'
import File from '../../src/components/File.vue'

describe('File', () => {
  it('varsayılan karo düğme değildir (role=img)', async () => {
    const wrapper = mountUi(File, { props: { name: 'menu.pdf' } })
    await flush(2)
    expect(wrapper.element.tagName).toBe('DIV')
    expect(wrapper.element.getAttribute('role')).toBe('img')
  })

  it('interactive karo düğme olur, click yayar; açıklama etikete eklenir', async () => {
    const wrapper = mountUi(File, { props: { name: 'fatura.pdf', description: '270 KB', interactive: true } })
    await flush(2)
    const root = wrapper.element
    expect(root.tagName).toBe('BUTTON')
    expect(root.getAttribute('aria-label')).toContain('270 KB')
    root.click()
    expect(wrapper.emitted('click')).toHaveLength(1)
  })

  it('src küçük resmi ikonun yerine çizer, yüklenemezse ikona döner', async () => {
    const wrapper = mountUi(File, { props: { name: 'fis.webp', src: 'https://example.test/fis.webp' } })
    await flush(2)
    const img = wrapper.element.querySelector('img.ui-file-thumb')
    expect(img).toBeTruthy()
    img.dispatchEvent(new Event('error'))
    await flush(2)
    expect(wrapper.element.querySelector('img.ui-file-thumb')).toBeNull()
  })
})
