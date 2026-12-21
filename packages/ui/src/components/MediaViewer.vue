<template>
  <Teleport :to="portalTarget">
    <Transition
      name="ui-media-viewer"
      appear
      @after-leave="$emit('after-leave')"
    >
      <div
        v-if="open && normalizedItems.length"
        ref="root"
        class="ui-media-viewer dark"
        :class="{
          'ui-media-viewer--chrome-hidden': !chromeVisible,
          'ui-media-viewer--zoomed': isZoomed,
          'ui-media-viewer--dragging': dragging,
        }"
        :style="rootStyle"
        role="dialog"
        aria-modal="true"
        :aria-label="ariaLabelText"
        tabindex="-1"
        @keydown="onKeydown"
      >
        <div
          class="ui-media-viewer__backdrop"
          aria-hidden="true"
        />

        <div
          ref="stage"
          class="ui-media-viewer__stage"
          @pointerdown="onPointerDown"
          @pointermove="onPointerMove"
          @pointerup="onPointerUp"
          @pointercancel="onPointerUp"
          @wheel="onWheel"
        >
          <div
            v-for="slide in renderedSlides"
            :key="slide.item.key"
            class="ui-media-viewer__slide"
            :style="slideStyle(slide.index)"
            :aria-hidden="slide.index === currentIndex ? undefined : 'true'"
          >
            <div
              v-if="slide.item.kind === 'image' && !failed[slide.item.key]"
              class="ui-media-viewer__zoom"
              :style="slide.index === currentIndex ? zoomStyle : undefined"
            >
              <img
                :ref="(el) => setImageRef(slide.index, el)"
                :src="slide.item.src"
                :alt="slide.item.alt"
                class="ui-media-viewer__img"
                draggable="false"
                decoding="async"
                @error="markFailed(slide.item.key)"
              >
            </div>
            <video
              v-else-if="slide.item.kind === 'video'"
              :src="slide.item.src"
              :poster="slide.item.poster || undefined"
              class="ui-media-viewer__video"
              controls
              playsinline
              preload="metadata"
            />
            <iframe
              v-else-if="slide.item.kind === 'pdf'"
              :src="slide.index === currentIndex ? slide.item.src : undefined"
              :title="slide.item.name || slide.item.alt"
              class="ui-media-viewer__frame"
            />
            <div
              v-else
              class="ui-media-viewer__file"
            >
              <slot
                name="fallback"
                :item="slide.item.raw"
                :index="slide.index"
              >
                <span class="ui-media-viewer__file-icon">
                  <ui-icon
                    :name="slide.item.kind === 'audio' ? 'waveform-lines' : 'file'"
                    type="light"
                  />
                </span>
                <p
                  v-if="slide.item.name"
                  class="ui-media-viewer__file-name"
                >
                  {{ slide.item.name }}
                </p>
                <audio
                  v-if="slide.item.kind === 'audio'"
                  :src="slide.item.src"
                  controls
                  preload="metadata"
                  class="ui-media-viewer__audio"
                />
                <p
                  v-else
                  class="ui-media-viewer__file-hint"
                >
                  {{ noPreviewLabel }}
                </p>
              </slot>
            </div>
          </div>

          <ui-button
            v-if="hasPrev"
            type="button"
            variant="solid"
            color="secondary"
            cubed
            prefix-icon="chevron-left"
            class="ui-media-viewer__nav ui-media-viewer__nav--prev ui-icon--dir"
            :aria-label="prevLabel"
            @click.stop="goPrev"
          />
          <ui-button
            v-if="hasNext"
            type="button"
            variant="solid"
            color="secondary"
            cubed
            prefix-icon="chevron-right"
            class="ui-media-viewer__nav ui-media-viewer__nav--next ui-icon--dir"
            :aria-label="nextLabel"
            @click.stop="goNext"
          />
        </div>

        <div class="ui-media-viewer__bar ui-media-viewer__bar--top">
          <ui-button
            ref="closeButton"
            type="button"
            variant="solid"
            color="secondary"
            cubed
            prefix-icon="xmark"
            :aria-label="closeLabel"
            @click="close"
          />
          <div class="ui-media-viewer__heading">
            <p
              v-if="activeItem.name"
              class="ui-media-viewer__title"
            >
              {{ activeItem.name }}
            </p>
            <p
              v-if="subtitle"
              class="ui-media-viewer__subtitle"
              aria-live="polite"
            >
              {{ subtitle }}
            </p>
          </div>
          <div class="ui-media-viewer__actions">
            <ui-button
              v-if="canZoom"
              type="button"
              variant="solid"
              color="secondary"
              cubed
              class="ui-media-viewer__zoom-toggle"
              :prefix-icon="isZoomed ? 'magnifying-glass-minus' : 'magnifying-glass-plus'"
              :aria-label="isZoomed ? zoomOutLabel : zoomInLabel"
              @click="toggleZoom"
            />
            <slot
              name="actions"
              :item="activeItem.raw"
              :index="currentIndex"
            />
          </div>
        </div>

        <div
          v-if="showThumbnails && normalizedItems.length > 1"
          ref="thumbs"
          class="ui-media-viewer__bar ui-media-viewer__bar--bottom"
          role="tablist"
          :aria-label="thumbnailsLabel"
        >
          <button
            v-for="(item, index) in normalizedItems"
            :key="item.key"
            type="button"
            role="tab"
            class="ui-media-viewer__thumb"
            :class="{ 'ui-media-viewer__thumb--active': index === currentIndex }"
            :aria-selected="index === currentIndex ? 'true' : 'false'"
            :aria-label="item.name || counterText(index)"
            :data-index="index"
            @click="goTo(index)"
          >
            <img
              v-if="item.thumbnail && !failed[item.key]"
              :src="item.thumbnail"
              alt=""
              loading="lazy"
              draggable="false"
            >
            <ui-icon
              v-else
              :name="kindIcon(item.kind)"
              type="light"
            />
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script>
import { uiPortalMixin } from '../theme/ui-portal.js'
import { pushOverlay, releaseOverlay } from '../theme/overlay-stack.js'
import { captureReturnFocus, restoreFocus, trapTabKey } from '../utils/focus-trap.js'
import { logicalArrowKey } from '../utils/direction.js'
import { resolveMediaKind } from '../utils/media-kind.js'
import { getAppliedUiTheme } from '../theme/apply-theme.js'
import { resolveThemeVars } from '../theme/build-theme-css.js'
import { DEFAULT_THEME_ID, resolveTheme } from '../theme/registry.js'

const KIND_ICONS = {
  image: 'image',
  video: 'film',
  audio: 'waveform-lines',
  pdf: 'file-pdf',
  file: 'file',
}

/** Kaydırma eşiği (genişlik oranı) ve hız (px/ms): biri aşılırsa komşu öğeye geçilir. */
const SWIPE_RATIO = 0.18
const SWIPE_VELOCITY = 0.45
/** Aşağı çekip kapatma eşikleri. */
const DISMISS_DISTANCE = 110
const DISMISS_VELOCITY = 0.6
/** Dokunma: bu kadar oynamayan basış tıktır; iki tık bu süre / mesafede çift sayılır. */
const TAP_SLOP = 6
const DOUBLE_TAP_MS = 280
const DOUBLE_TAP_SLOP = 32
const DOUBLE_TAP_SCALE = 2.5
/** Komşu slaytlar arasındaki boşluk (px). */
const SLIDE_GAP = 16

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

/**
 * Tam ekran medya görüntüleyici (galeri / lightbox). Görsel, video, ses ve PDF'yi gösterir;
 * önizlenemeyen dosyada `#fallback` çizilir.
 *
 * - Dokunmatik: yatay kaydırma ile önceki / sonraki, iki parmakla yakınlaştırma, çift dokunuşla
 *   yakınlaştır / sıfırla, yakınken sürükleyerek gezinme, aşağı çekip kapatma, tek dokunuşla
 *   üst / alt çubukları gizle.
 * - Fare / klavye: önceki / sonraki düğmeleri, tekerlekle yakınlaştırma, çift tıkla yakınlaştırma,
 *   ← → ile gezinme, + / − / 0 ile yakınlık, Escape ile kapatma.
 * - Açıkken en üst modal katmandır (`overlay-stack`): altındaki dialog odak tutmaz.
 *
 * `items` öğesi: `{ src | url, type?, mimeType?, name?, alt?, description?, thumbnail?, poster?, key | id? }`.
 * `type` verilmezse tür `mimeType` ya da uzantıdan çıkarılır (`image` · `video` · `audio` · `pdf` · `file`).
 */
export default {
  name: 'MediaViewer',
  mixins: [uiPortalMixin],
  props: {
    /** Görünürlük (`v-model:open`). */
    open: {
      type: Boolean,
      default: false,
    },
    /** Gösterilecek öğeler; sıra gezinme sırasıdır. */
    items: {
      type: Array,
      default: () => [],
    },
    /** Açık öğenin sırası (`v-model:index`). */
    index: {
      type: Number,
      default: 0,
    },
    /** Birden fazla öğede alt küçük resim şeridi. */
    showThumbnails: {
      type: Boolean,
      default: true,
    },
    /** Görsel yakınlaştırma üst sınırı (1 = kapalı). */
    maxZoom: {
      type: Number,
      default: 4,
      validator: (v) => v >= 1,
    },
    /** Erişilebilir ad; boşsa "Medya görüntüleyici". */
    ariaLabel: {
      type: String,
      default: '',
    },
  },
  emits: ['update:open', 'update:index', 'after-leave'],
  data() {
    return {
      currentIndex: 0,
      chromeVisible: true,
      scale: 1,
      tx: 0,
      ty: 0,
      dragX: 0,
      dragY: 0,
      dragging: false,
      animatingZoom: false,
      failed: {},
      zIndex: null,
      darkVars: {},
    }
  },
  computed: {
    normalizedItems() {
      return (this.items || [])
        .map((item, i) => {
          const src = String(item?.src ?? item?.url ?? '').trim()
          if (!src) return null
          const kind = resolveMediaKind(item, src)
          const name = String(item?.name ?? item?.title ?? '')
          return {
            raw: item,
            key: String(item?.key ?? item?.id ?? `${i}:${src}`),
            src,
            kind,
            name,
            alt: String(item?.alt || name || this.$t('ui.photo.fallbackAlt')),
            description: String(item?.description ?? ''),
            thumbnail: String(item?.thumbnail ?? item?.thumb ?? (kind === 'image' ? src : '')),
            poster: String(item?.poster ?? ''),
          }
        })
        .filter(Boolean)
    },
    activeItem() {
      return this.normalizedItems[this.currentIndex] || this.normalizedItems[0] || {}
    },
    /** Yalnız açık öğe ve iki komşusu çizilir (büyük galeride bellek / ağ). */
    renderedSlides() {
      const out = []
      for (let i = this.currentIndex - 1; i <= this.currentIndex + 1; i += 1) {
        const item = this.normalizedItems[i]
        if (item) out.push({ index: i, item })
      }
      return out
    },
    hasPrev() {
      return this.currentIndex > 0
    },
    hasNext() {
      return this.currentIndex < this.normalizedItems.length - 1
    },
    isZoomed() {
      return this.scale > 1.01
    },
    canZoom() {
      return this.maxZoom > 1 && this.activeItem.kind === 'image' && !this.failed[this.activeItem.key]
    },
    subtitle() {
      const parts = []
      if (this.normalizedItems.length > 1) parts.push(this.counterText(this.currentIndex))
      if (this.activeItem.description) parts.push(this.activeItem.description)
      return parts.join(' · ')
    },
    zoomStyle() {
      return {
        transform: `translate3d(${this.tx}px, ${this.ty}px, 0) scale(${this.scale})`,
        transition: this.animatingZoom ? undefined : 'none',
      }
    },
    rootStyle() {
      const fade = clamp(Math.abs(this.dragY) / 400, 0, 0.7)
      return {
        ...this.darkVars,
        zIndex: this.zIndex == null ? undefined : String(this.zIndex),
        '--ui-media-viewer-backdrop-opacity': String(1 - fade),
      }
    },
    ariaLabelText() {
      return this.ariaLabel || this.$t('ui.mediaViewer.aria')
    },
    closeLabel() {
      return this.$t('ui.dialog.close')
    },
    prevLabel() {
      return this.$t('ui.mediaViewer.prev')
    },
    nextLabel() {
      return this.$t('ui.mediaViewer.next')
    },
    zoomInLabel() {
      return this.$t('ui.mediaViewer.zoomIn')
    },
    zoomOutLabel() {
      return this.$t('ui.mediaViewer.zoomOut')
    },
    thumbnailsLabel() {
      return this.$t('ui.mediaViewer.thumbnails')
    },
    noPreviewLabel() {
      return this.$t('ui.mediaViewer.noPreview')
    },
  },
  watch: {
    open: {
      immediate: true,
      handler(open) {
        if (open) this.onOpen()
        else this.onClose()
      },
    },
    index(next) {
      if (this.open && next !== this.currentIndex) this.goTo(next, { emit: false })
    },
    normalizedItems(list) {
      if (!list.length) {
        if (this.open) this.close()
        return
      }
      if (this.currentIndex > list.length - 1) this.goTo(list.length - 1)
    },
    currentIndex() {
      this.$nextTick(() => this.scrollThumbIntoView())
    },
  },
  created() {
    this.pointers = new Map()
    this.imageRefs = new Map()
    this.gesture = null
    this.lastTap = null
    this.singleTapTimer = null
    this.returnFocus = null
    this.previousOverflow = null
  },
  beforeUnmount() {
    this.onClose()
  },
  methods: {
    counterText(index) {
      return this.$t('ui.mediaViewer.counter', { current: index + 1, total: this.normalizedItems.length })
    },
    kindIcon(kind) {
      return KIND_ICONS[kind] || KIND_ICONS.file
    },
    setImageRef(index, el) {
      if (el) this.imageRefs.set(index, el)
      else this.imageRefs.delete(index)
    },
    markFailed(key) {
      this.failed = { ...this.failed, [key]: true }
    },
    onOpen() {
      if (typeof document === 'undefined' || this.zIndex != null) return
      this.currentIndex = clamp(this.index, 0, Math.max(0, this.normalizedItems.length - 1))
      this.chromeVisible = true
      this.failed = {}
      this.resetZoom(false)
      this.dragX = 0
      this.dragY = 0
      this.darkVars = this.resolveDarkVars()
      this.returnFocus = captureReturnFocus()
      this.zIndex = pushOverlay(this, 'modal', () => this.close())
      this.previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      this.$nextTick(() => {
        this.$refs.root?.focus?.({ preventScroll: true })
        this.scrollThumbIntoView()
      })
    },
    onClose() {
      clearTimeout(this.singleTapTimer)
      this.pointers?.clear()
      if (this.zIndex == null) return
      releaseOverlay(this)
      this.zIndex = null
      if (typeof document !== 'undefined') document.body.style.overflow = this.previousOverflow || ''
      const target = this.returnFocus
      this.returnFocus = null
      this.$nextTick(() => restoreFocus(target))
    },
    close() {
      this.$emit('update:open', false)
    },
    /**
     * Görüntüleyici her temada koyudur. `.dark` sınıfı tek başına yetmez: `:root`'ta çözülen türetilmiş
     * token'lar (`--control-bg` …) açık sayfadan açık değerle miras gelir. Etkin temanın (önizleme
     * sağlayıcısı → kök tema → varsayılan) koyu token'ları köke inline yazılır.
     */
    resolveDarkVars() {
      try {
        const target = typeof this.portalTarget === 'string' ? document.querySelector(this.portalTarget) : this.portalTarget
        const scopedId = target?.closest?.('[data-ui-theme]')?.getAttribute('data-ui-theme')
        const pkg = (scopedId && resolveTheme(scopedId)) || getAppliedUiTheme() || resolveTheme(DEFAULT_THEME_ID)
        return pkg ? resolveThemeVars(pkg, 'dark') : {}
      } catch {
        return {}
      }
    },
    goTo(index, { emit = true } = {}) {
      const next = clamp(index, 0, Math.max(0, this.normalizedItems.length - 1))
      if (next === this.currentIndex) return
      this.currentIndex = next
      this.resetZoom(false)
      if (emit) this.$emit('update:index', next)
    },
    goPrev() {
      if (this.hasPrev) this.goTo(this.currentIndex - 1)
    },
    goNext() {
      if (this.hasNext) this.goTo(this.currentIndex + 1)
    },
    scrollThumbIntoView() {
      const strip = this.$refs.thumbs
      const thumb = strip?.querySelector?.(`[data-index="${this.currentIndex}"]`)
      if (!thumb || typeof thumb.scrollIntoView !== 'function') return
      thumb.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
    },
    slideStyle(index) {
      const offset = index - this.currentIndex
      const y = offset === 0 ? this.dragY : 0
      const shrink = offset === 0 && this.dragY ? 1 - clamp(Math.abs(this.dragY) / 1600, 0, 0.15) : 1
      return {
        transform: `translate3d(calc(${offset * 100}% + ${offset * SLIDE_GAP + this.dragX}px), ${y}px, 0) scale(${shrink})`,
      }
    },

    /* ---------- Yakınlaştırma ---------- */
    stageRect() {
      return this.$refs.stage?.getBoundingClientRect?.() || { left: 0, top: 0, width: 0, height: 0 }
    },
    /** İstemci koordinatı → sahne merkezine göre nokta. */
    toStagePoint(clientX, clientY) {
      const rect = this.stageRect()
      return { x: clientX - rect.left - rect.width / 2, y: clientY - rect.top - rect.height / 2 }
    },
    /** Yakınken görselin sahne dışına taşabileceği en fazla kayma. */
    panBounds(scale = this.scale) {
      const img = this.imageRefs.get(this.currentIndex)
      const rect = this.stageRect()
      const w = img?.offsetWidth || rect.width
      const h = img?.offsetHeight || rect.height
      return {
        x: Math.max(0, (w * scale - rect.width) / 2),
        y: Math.max(0, (h * scale - rect.height) / 2),
      }
    },
    clampPan() {
      const bounds = this.panBounds()
      this.tx = clamp(this.tx, -bounds.x, bounds.x)
      this.ty = clamp(this.ty, -bounds.y, bounds.y)
    },
    /** `point` (sahne merkezine göre) yerinde kalacak biçimde ölçeği değiştirir. */
    zoomAround(point, nextScale, animate = false) {
      const scale = clamp(nextScale, 1, this.maxZoom)
      const imgX = (point.x - this.tx) / this.scale
      const imgY = (point.y - this.ty) / this.scale
      this.animatingZoom = animate
      this.scale = scale
      this.tx = point.x - scale * imgX
      this.ty = point.y - scale * imgY
      if (scale <= 1) {
        this.tx = 0
        this.ty = 0
      }
      this.clampPan()
    },
    resetZoom(animate = true) {
      this.animatingZoom = animate
      this.scale = 1
      this.tx = 0
      this.ty = 0
    },
    toggleZoom() {
      if (!this.canZoom) return
      if (this.isZoomed) this.resetZoom()
      else this.zoomAround({ x: 0, y: 0 }, Math.min(DOUBLE_TAP_SCALE, this.maxZoom), true)
    },
    zoomBy(factor) {
      if (!this.canZoom) return
      this.zoomAround({ x: 0, y: 0 }, this.scale * factor, true)
    },
    onWheel(event) {
      if (!this.canZoom) return
      event.preventDefault()
      const speed = event.ctrlKey ? 0.01 : 0.0015
      const point = this.toStagePoint(event.clientX, event.clientY)
      this.zoomAround(point, this.scale * Math.exp(-event.deltaY * speed))
    },

    /* ---------- İşaretçi hareketleri ---------- */
    isNativeControl(target) {
      return Boolean(target?.closest?.('video, audio, iframe, button, a'))
    },
    onPointerDown(event) {
      if (event.pointerType === 'mouse' && event.button !== 0) return
      if (this.isNativeControl(event.target)) return
      this.$refs.stage?.setPointerCapture?.(event.pointerId)
      this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
      if (this.pointers.size === 1) {
        this.start = {
          x: event.clientX,
          y: event.clientY,
          t: performance.now(),
          tx: this.tx,
          ty: this.ty,
          type: event.pointerType,
          target: event.target,
        }
        this.moved = false
        this.gesture = null
      } else if (this.pointers.size === 2 && this.canZoom) {
        const [a, b] = [...this.pointers.values()]
        this.pinch = {
          distance: Math.hypot(a.x - b.x, a.y - b.y) || 1,
          mid: this.toStagePoint((a.x + b.x) / 2, (a.y + b.y) / 2),
          scale: this.scale,
          tx: this.tx,
          ty: this.ty,
        }
        this.gesture = 'pinch'
        this.moved = true
        this.dragX = 0
        this.dragY = 0
        this.dragging = true
        this.animatingZoom = false
      }
    },
    onPointerMove(event) {
      if (!this.pointers.has(event.pointerId)) return
      this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })

      if (this.gesture === 'pinch') {
        if (this.pointers.size < 2) return
        const [a, b] = [...this.pointers.values()]
        const distance = Math.hypot(a.x - b.x, a.y - b.y) || 1
        const mid = this.toStagePoint((a.x + b.x) / 2, (a.y + b.y) / 2)
        const p = this.pinch
        // Alt sınırda hafif esneme: bırakınca 1'e döner.
        const scale = clamp((p.scale * distance) / p.distance, 0.7, this.maxZoom * 1.15)
        const imgX = (p.mid.x - p.tx) / p.scale
        const imgY = (p.mid.y - p.ty) / p.scale
        this.scale = scale
        this.tx = mid.x - scale * imgX
        this.ty = mid.y - scale * imgY
        return
      }
      if (this.pointers.size !== 1 || !this.start || this.gesture === 'settle') return

      const dx = event.clientX - this.start.x
      const dy = event.clientY - this.start.y
      if (!this.moved && Math.hypot(dx, dy) < TAP_SLOP) return
      this.moved = true
      this.dragging = true

      if (this.isZoomed) {
        this.gesture = 'pan'
        this.animatingZoom = false
        const bounds = this.panBounds()
        this.tx = this.rubber(this.start.tx + dx, bounds.x)
        this.ty = this.rubber(this.start.ty + dy, bounds.y)
        return
      }
      if (!this.gesture) {
        this.gesture = Math.abs(dx) >= Math.abs(dy) || this.start.type === 'mouse' ? 'swipe' : 'dismiss'
      }
      if (this.gesture === 'swipe') {
        const edge = (dx > 0 && !this.hasPrev) || (dx < 0 && !this.hasNext)
        this.dragX = edge ? dx * 0.3 : dx
      } else if (this.gesture === 'dismiss') {
        this.dragY = dy
      }
    },
    /** Sınır dışına sürüklemede direnç (iOS esnemesi). */
    rubber(value, limit) {
      if (value > limit) return limit + (value - limit) * 0.3
      if (value < -limit) return -limit + (value + limit) * 0.3
      return value
    },
    onPointerUp(event) {
      if (!this.pointers.has(event.pointerId)) return
      this.pointers.delete(event.pointerId)
      this.$refs.stage?.releasePointerCapture?.(event.pointerId)

      if (this.gesture === 'pinch') {
        if (this.pointers.size > 0) {
          // Bir parmak kalktı: kalan parmak yeni bir hareket başlatana dek bekle.
          this.gesture = 'settle'
          return
        }
        this.finishZoomGesture()
        return
      }
      if (this.pointers.size > 0) return

      const start = this.start
      this.start = null
      this.dragging = false
      if (!start) return
      const dt = Math.max(1, performance.now() - start.t)

      if (this.gesture === 'settle' || this.gesture === 'pan') {
        this.finishZoomGesture()
        return
      }
      if (this.gesture === 'swipe') {
        const width = this.stageRect().width || 1
        const dx = this.dragX
        const velocity = (event.clientX - start.x) / dt
        this.dragX = 0
        if ((dx < -width * SWIPE_RATIO || velocity < -SWIPE_VELOCITY) && this.hasNext) this.goNext()
        else if ((dx > width * SWIPE_RATIO || velocity > SWIPE_VELOCITY) && this.hasPrev) this.goPrev()
        this.gesture = null
        return
      }
      if (this.gesture === 'dismiss') {
        const dy = this.dragY
        const velocity = (event.clientY - start.y) / dt
        this.gesture = null
        if (Math.abs(dy) > DISMISS_DISTANCE || Math.abs(velocity) > DISMISS_VELOCITY) {
          this.close()
          return
        }
        this.dragY = 0
        return
      }
      if (!this.moved) this.onTap(event, start)
    },
    finishZoomGesture() {
      this.gesture = null
      this.dragging = false
      this.animatingZoom = true
      if (this.scale <= 1.01) {
        this.resetZoom()
        return
      }
      if (this.scale > this.maxZoom) this.zoomAround({ x: 0, y: 0 }, this.maxZoom, true)
      this.clampPan()
    },
    onTap(event, start) {
      const now = performance.now()
      const last = this.lastTap
      if (last && now - last.t < DOUBLE_TAP_MS && Math.hypot(event.clientX - last.x, event.clientY - last.y) < DOUBLE_TAP_SLOP) {
        clearTimeout(this.singleTapTimer)
        this.lastTap = null
        if (!this.canZoom) return
        if (this.isZoomed) this.resetZoom()
        else this.zoomAround(this.toStagePoint(event.clientX, event.clientY), Math.min(DOUBLE_TAP_SCALE, this.maxZoom), true)
        return
      }
      this.lastTap = { t: now, x: event.clientX, y: event.clientY }
      clearTimeout(this.singleTapTimer)
      const onMedia = Boolean(start.target?.closest?.('.ui-media-viewer__img'))
      this.singleTapTimer = setTimeout(() => {
        this.lastTap = null
        if (start.type === 'mouse') {
          // Fare: görselin dışındaki boşluğa tık kapatır (dialog arka planı gibi).
          if (!onMedia && !this.isZoomed) this.close()
          return
        }
        this.chromeVisible = !this.chromeVisible
      }, DOUBLE_TAP_MS)
    },

    /* ---------- Klavye ---------- */
    onKeydown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        if (this.isZoomed) this.resetZoom()
        else this.close()
        return
      }
      if (trapTabKey(event, this.$refs.root)) return
      const tag = String(event.target?.tagName || '').toLowerCase()
      if (tag === 'video' || tag === 'audio') return
      const arrow = logicalArrowKey(event.key, event.currentTarget)
      if (arrow === 'ArrowLeft' && !this.isZoomed) {
        event.preventDefault()
        this.goPrev()
      } else if (arrow === 'ArrowRight' && !this.isZoomed) {
        event.preventDefault()
        this.goNext()
      } else if (event.key === '+' || event.key === '=') {
        event.preventDefault()
        this.zoomBy(1.5)
      } else if (event.key === '-') {
        event.preventDefault()
        this.zoomBy(1 / 1.5)
      } else if (event.key === '0') {
        event.preventDefault()
        this.resetZoom()
      } else if (event.key === 'Home') {
        event.preventDefault()
        this.goTo(0)
      } else if (event.key === 'End') {
        event.preventDefault()
        this.goTo(this.normalizedItems.length - 1)
      }
    },
  },
}
</script>
