<template>
  <div
    class="ui-photos"
    :class="layoutClass"
    :data-count="displayCount"
  >
    <ui-photo
      v-for="(item, index) in visibleItems"
      :key="item.key || `${item.src}-${index}`"
      :src="item.src"
      :alt="item.alt || ''"
      :favorite="Boolean(item.favorite)"
      :aspect="aspect"
      :preview="preview"
      :gallery-index="index"
      :overflow-label="index === visibleItems.length - 1 && overflowCount > 0 ? overflowLabel : ''"
      :aria-label="item.alt || undefined"
      @open-preview="openPreviewAt"
    />
  </div>

  <MediaViewer
    v-model:open="previewOpen"
    v-model:index="previewIndex"
    :items="viewerItems"
    :aria-label="previewAriaLabel"
  />
</template>

<script>
import { cn } from '../utils/cn.js'
import MediaViewer from './MediaViewer.vue'

const ASPECTS = ['square', 'video', 'auto']

/** Fotoğraf ızgarası; dokununca tam ekran galeri (`ui-media-viewer`) açılır. */
export default {
  name: 'Photos',
  components: { MediaViewer },
  props: {
    items: {
      type: Array,
      default: () => [],
    },
    max: {
      type: Number,
      default: 4,
    },
    aspect: {
      type: String,
      default: 'square',
      validator: (v) => ASPECTS.includes(v),
    },
    preview: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      previewOpen: false,
      previewIndex: 0,
    }
  },
  computed: {
    normalizedItems() {
      return (this.items || [])
        .map((item, index) => {
          const src = String(item?.src ?? item?.url ?? '').trim()
          if (!src) return null
          return {
            key: item?.id ?? item?.key ?? null,
            src,
            alt: item?.alt ?? '',
            favorite: Boolean(item?.favorite ?? item?.isFavorite ?? item?.is_favorite),
          }
        })
        .filter(Boolean)
    },
    displayCount() {
      return Math.min(this.normalizedItems.length, this.max)
    },
    overflowCount() {
      return Math.max(0, this.normalizedItems.length - this.max)
    },
    visibleItems() {
      if (!this.normalizedItems.length) return []
      return this.normalizedItems.slice(0, this.max)
    },
    overflowLabel() {
      return this.$t('ui.photos.more', { count: this.overflowCount })
    },
    layoutClass() {
      const count = this.visibleItems.length
      return cn(
        count ? `ui-photos--count-${Math.min(count, 4)}` : 'ui-photos--empty',
        this.overflowCount > 0 && count >= this.max ? 'ui-photos--has-overflow' : '',
      )
    },
    viewerItems() {
      return this.normalizedItems.map((item) => ({
        key: item.key ?? item.src,
        src: item.src,
        type: 'image',
        alt: item.alt || this.$t('ui.photo.fallbackAlt'),
      }))
    },
    previewAriaLabel() {
      return this.$t('ui.photo.previewAria')
    },
  },
  methods: {
    openPreviewAt(index) {
      if (!this.preview || !this.normalizedItems.length) return
      this.previewIndex = Math.max(0, Math.min(index, this.normalizedItems.length - 1))
      this.previewOpen = true
    },
    closePreview() {
      this.previewOpen = false
    },
  },
}
</script>
