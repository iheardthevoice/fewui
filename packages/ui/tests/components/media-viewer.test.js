import { afterEach, describe, expect, it } from 'vitest'
import { flush, mountUi, press } from '../mount.js'
import MediaViewer from '../../src/components/MediaViewer.vue'
import { resolveMediaKind } from '../../src/utils/media-kind.js'

const items = [
  { key: 'a', name: 'fis.jpg', src: 'https://example.test/fis.jpg' },
  { key: 'b', name: 'fatura.pdf', src: 'https://example.test/fatura.pdf' },
  { key: 'c', name: 'urunler.xlsx', mimeType: 'application/vnd.ms-excel', src: 'https://example.test/urunler.xlsx' },
]

function viewer() {
  return document.body.querySelector('.ui-media-viewer')
}

describe('MediaViewer', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    document.body.style.overflow = ''
  })

  it('tür: açık type → mime → uzantı → data adresi', () => {
    expect(resolveMediaKind({ type: 'video' })).toBe('video')
    expect(resolveMediaKind({ mimeType: 'image/webp' })).toBe('image')
    expect(resolveMediaKind({ mime_type: 'application/pdf' })).toBe('pdf')
    expect(resolveMediaKind({ name: 'kayit.MP3' })).toBe('audio')
    expect(resolveMediaKind({}, 'https://x.test/a.docx?v=2')).toBe('file')
    expect(resolveMediaKind({}, 'data:image/png;base64,AAA')).toBe('image')
  })

  it('açılınca tam ekran modal olur, sayaç ve küçük resimler çizilir, gövde kaydırması kilitlenir', async () => {
    mountUi(MediaViewer, { props: { open: true, items, index: 1 } })
    await flush(2)
    const root = viewer()
    expect(root).toBeTruthy()
    expect(root.getAttribute('aria-modal')).toBe('true')
    expect(root.querySelector('.ui-media-viewer__subtitle').textContent).toContain('2 / 3')
    expect(root.querySelectorAll('.ui-media-viewer__thumb')).toHaveLength(3)
    expect(root.querySelector('iframe.ui-media-viewer__frame')).toBeTruthy()
    expect(document.body.style.overflow).toBe('hidden')
  })

  it('oklar gezinir ve update:index yayar; Escape kapatır', async () => {
    const wrapper = mountUi(MediaViewer, { props: { open: true, items, index: 0 } })
    await flush(2)
    press(viewer(), 'ArrowRight')
    await flush(2)
    expect(wrapper.emitted('update:index')?.at(-1)).toEqual([1])
    press(viewer(), 'ArrowLeft')
    await flush(2)
    expect(wrapper.emitted('update:index')?.at(-1)).toEqual([0])
    press(viewer(), 'Escape')
    expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false])
  })

  it('önizlenemeyen dosyada #fallback, başlıkta #actions slotu öğeyle çizilir', async () => {
    mountUi(MediaViewer, {
      props: { open: true, items, index: 2 },
      slots: {
        fallback: '<template #fallback="{ item }"><p class="fb">{{ item.name }}</p></template>',
        actions: '<template #actions="{ index }"><span class="act">{{ index }}</span></template>',
      },
    })
    await flush(2)
    expect(viewer().querySelector('.fb')?.textContent).toBe('urunler.xlsx')
    expect(viewer().querySelector('.act')?.textContent).toBe('2')
  })

  it('küçük resme tıklamak o öğeye geçer', async () => {
    const wrapper = mountUi(MediaViewer, { props: { open: true, items, index: 0 } })
    await flush(2)
    viewer().querySelectorAll('.ui-media-viewer__thumb')[2].click()
    await flush(2)
    expect(wrapper.emitted('update:index')?.at(-1)).toEqual([2])
    expect(viewer().querySelector('.ui-media-viewer__thumb--active')?.dataset.index).toBe('2')
  })
})
