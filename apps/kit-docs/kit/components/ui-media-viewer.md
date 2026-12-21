---
title: ui-media-viewer
outline: [2, 3]
---

# ui-media-viewer

Tam ekran medya görüntüleyici: ek / medya karosuna dokununca açılır. Telefonda kaydırarak geçiş, iki parmakla veya çift dokunuşla yakınlaştırma, aşağı çekip kapatma; masaüstünde oklar ve tekerlek. Önizlenemeyen dosyada `#fallback`, başlık sağında `#actions` (aç, indir, sil …) kullanılır.

## Example

<ExampleFrame name="MediaViewer" />

```vue
<template>
  <div class="flex flex-wrap items-start gap-4">
    <ui-file
      v-for="(item, index) in items"
      :key="item.key"
      :name="item.name"
      :src="item.type === 'image' ? item.src : ''"
      :description="item.description"
      interactive
      @click="openAt(index)"
    />

    <ui-media-viewer
      v-model:open="open"
      v-model:index="index"
      :items="items"
    >
      <template #actions>
        <ui-button
          type="button"
          variant="solid"
          color="secondary"
          cubed
          prefix-icon="arrow-up-right-from-square"
          aria-label="Aç"
        />
      </template>
    </ui-media-viewer>
  </div>
</template>

<script>
function sampleImage(background, accent, width = 900, height = 1200) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}' viewBox='0 0 ${width} ${height}'><rect width='${width}' height='${height}' fill='${background}'/><circle cx='${width / 2}' cy='${height / 2}' r='${Math.min(width, height) / 3}' fill='${accent}'/></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

export default {
  name: 'MediaViewerExample',
  data() {
    return {
      open: false,
      index: 0,
      items: [
        { key: 'fatura', name: 'fatura-aralik.webp', type: 'image', src: sampleImage('#fde68a', '#f97316'), description: '270 KB' },
        { key: 'fis', name: 'fis-0412.jpg', type: 'image', src: sampleImage('#bbf7d0', '#16a34a', 1600, 900), description: '184 KB' },
        { key: 'tablo', name: 'urunler.xlsx', type: 'file', src: 'https://example.com/urunler.xlsx', description: '48 KB' },
      ],
    }
  },
  methods: {
    openAt(index) {
      this.index = index
      this.open = true
    },
  },
}
</script>
```

## Usage

Registered globally as `<ui-media-viewer>` by `app.use(UiLib)`. Local import: `import { MediaViewer } from 'fewui'`.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `false` | Görünürlük (`v-model:open`). |
| `items` | `unknown[]` | `[]` | Gösterilecek öğeler; sıra gezinme sırasıdır. |
| `index` | `number` | `0` | Açık öğenin sırası (`v-model:index`). |
| `show-thumbnails` | `boolean` | `true` | Birden fazla öğede alt küçük resim şeridi. |
| `max-zoom` | `number` | `4` | Görsel yakınlaştırma üst sınırı (1 = kapalı). |
| `aria-label` | `string` | `""` | Erişilebilir ad; boşsa "Medya görüntüleyici". |

## Events

| Event | Listener |
| --- | --- |
| `update:open` | `@update:open` |
| `update:index` | `@update:index` |
| `after-leave` | `@after-leave` |

## Slots

| Slot | Slot props |
| --- | --- |
| `fallback` | `item`, `index` |
| `actions` | `item`, `index` |

