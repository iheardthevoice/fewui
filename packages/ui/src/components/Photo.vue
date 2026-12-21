<template>
  <component
    :is="rootTag"
    :type="interactive ? 'button' : undefined"
    :class="rootClass"
    v-bind="rootBind"
    @click="onClick"
  >
    <img
      v-if="src && !imageFailed"
      :src="src"
      :alt="resolvedAlt"
      class="ui-photo__img"
      loading="lazy"
      decoding="async"
      @error="imageFailed = true"
    >
    <span
      v-else
      class="ui-photo__empty"
      :aria-hidden="interactive ? 'true' : undefined"
    >
      <ui-icon
        name="image"
        type="light"
        class="ui-photo__empty-icon"
      />
    </span>
    <span
      v-if="favorite"
      class="ui-photo__favorite"
      aria-hidden="true"
    >
      <ui-icon
        name="star"
        type="light"
        size="xs"
      />
    </span>
    <span
      v-if="overflowLabel"
      class="ui-photo__overflow"
    >
      {{ overflowLabel }}
    </span>
  </component>

  <MediaViewer
    v-if="preview && src"
    v-model:open="previewOpen"
    :items="galleryList"
    :aria-label="previewAriaLabel"
  />
</template>

<script>
import { cn } from '../utils/cn.js'
import MediaViewer from './MediaViewer.vue'

const ASPECTS = ['square', 'video', 'auto']
const SIZES = ['fill', 'sm', 'md', 'lg']

const SIZE_CLASS = {
  fill: 'ui-photo--size-fill',
  sm: 'ui-photo--size-sm',
  md: 'ui-photo--size-md',
  lg: 'ui-photo--size-lg',
}

export default {
  name: 'Photo',
  components: { MediaViewer },
  inheritAttrs: false,
  props: {
    src: {
      type: String,
      default: '',
    },
    alt: {
      type: String,
      default: '',
    },
    favorite: {
      type: Boolean,
      default: false,
    },
    aspect: {
      type: String,
      default: 'square',
      validator: (v) => ASPECTS.includes(v),
    },
    size: {
      type: String,
      default: 'fill',
      validator: (v) => SIZES.includes(v),
    },
    interactive: {
      type: Boolean,
      default: true,
    },
    preview: {
      type: Boolean,
      default: true,
    },
    overflowLabel: {
      type: String,
      default: '',
    },
    galleryIndex: {
      type: Number,
      default: -1,
    },
  },
  emits: ['click', 'open-preview'],
  data() {
    return {
      imageFailed: false,
      previewOpen: false,
    }
  },
  computed: {
    rootTag() {
      return this.interactive ? 'button' : 'div'
    },
    rootClass() {
      return cn(
        'ui-photo',
        `ui-photo--aspect-${this.aspect}`,
        SIZE_CLASS[this.size] || SIZE_CLASS.fill,
        this.interactive && this.preview && this.src ? 'ui-photo--interactive' : '',
        this.overflowLabel ? 'ui-photo--overflow' : '',
        this.$attrs.class,
      )
    },
    passthroughAttrs() {
      const skip = new Set(['class'])
      const out = {}
      for (const [key, val] of Object.entries(this.$attrs)) {
        if (!skip.has(key)) out[key] = val
      }
      return out
    },
    rootBind() {
      if (!this.interactive) return this.passthroughAttrs
      const label =
        this.passthroughAttrs['aria-label'] != null && this.passthroughAttrs['aria-label'] !== ''
          ? this.passthroughAttrs['aria-label']
          : this.resolvedAlt
      return {
        ...this.passthroughAttrs,
        'aria-label': label,
      }
    },
    resolvedAlt() {
      if (this.alt) return this.alt
      return this.$t('ui.photo.fallbackAlt')
    },
    galleryList() {
      if (this.src) {
        return [{ src: this.src, alt: this.resolvedAlt, type: 'image' }]
      }
      return []
    },
    previewAriaLabel() {
      return this.$t('ui.photo.previewAria')
    },
  },
  watch: {
    src() {
      this.imageFailed = false
    },
  },
  methods: {
    onClick(event) {
      this.$emit('click', event)
      if (!this.interactive || !this.preview || !this.src) return
      if (this.galleryIndex >= 0) {
        this.$emit('open-preview', this.galleryIndex)
        return
      }
      this.previewOpen = true
    },
    closePreview() {
      this.previewOpen = false
    },
  },
}
</script>
