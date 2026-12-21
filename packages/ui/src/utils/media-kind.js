/** Medya türleri — `ui-media-viewer` öğe `type` değerleri. */
export const MEDIA_KINDS = ['image', 'video', 'audio', 'pdf', 'file']

const EXTENSIONS = {
  image: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'avif', 'svg', 'bmp', 'heic', 'heif'],
  video: ['mp4', 'webm', 'mov', 'm4v', 'ogv'],
  audio: ['mp3', 'wav', 'ogg', 'oga', 'm4a', 'aac', 'flac'],
  pdf: ['pdf'],
}

function extensionOf(value) {
  const clean = String(value || '').split(/[?#]/)[0]
  const dot = clean.lastIndexOf('.')
  const slash = clean.lastIndexOf('/')
  return dot > slash ? clean.slice(dot + 1).toLowerCase() : ''
}

/**
 * Öğenin medya türü: açık `type` → `mimeType` (`mime_type`) → ad / adres uzantısı → `data:` adresi.
 * Bilinmeyen tür `file` olur (önizlenemez, `#fallback` çizilir).
 * @param {{ type?: string, mimeType?: string, mime_type?: string, name?: string }} item
 * @param {string} [src]
 * @returns {'image' | 'video' | 'audio' | 'pdf' | 'file'}
 */
export function resolveMediaKind(item, src = '') {
  const explicit = String(item?.type || '').toLowerCase()
  if (MEDIA_KINDS.includes(explicit)) return explicit
  const mime = String(item?.mimeType ?? item?.mime_type ?? '').toLowerCase()
  if (mime.startsWith('image/')) return 'image'
  if (mime.startsWith('video/')) return 'video'
  if (mime.startsWith('audio/')) return 'audio'
  if (mime === 'application/pdf') return 'pdf'
  if (mime) return 'file'
  const url = String(src || item?.src || item?.url || '')
  const dataMime = url.match(/^data:([^;,]+)/)?.[1]?.toLowerCase()
  if (dataMime) return resolveMediaKind({ mimeType: dataMime })
  const ext = extensionOf(item?.name) || extensionOf(url)
  for (const [kind, list] of Object.entries(EXTENSIONS)) {
    if (list.includes(ext)) return kind
  }
  // Uzantısız görsel adresleri (CDN dönüşümü) yaygın; ad da yoksa görsel varsayılır.
  return ext ? 'file' : 'image'
}
