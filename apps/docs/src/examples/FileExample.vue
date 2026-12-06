<!-- Dosya ve klasör: ikon uzantıdan seçilir; boyutlar ve özel ikon / renk. -->
<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap items-start gap-4">
      <ui-file name="Menü 2026" kind="folder" />
      <ui-file name="menu-kis.pdf" />
      <ui-file name="urunler.xlsx" />
      <ui-file name="logo.png" />
      <ui-file name="sozlesme.docx" :basename-only="false" />
    </div>

    <div class="flex flex-wrap items-end gap-4">
      <ui-file name="gun-sonu.csv" size="sm" />
      <ui-file name="gun-sonu.csv" size="md" />
      <ui-file name="gun-sonu.csv" size="lg" />
      <ui-file name="Yedek" icon="box-archive" color="amber" />
    </div>

    <!-- Ek listesi: küçük resim + boyut; `interactive` karo düğme olur, tıklayınca önizleme açılır. -->
    <div class="flex flex-wrap items-start gap-4">
      <ui-file
        name="fatura-aralik.webp"
        :src="thumb"
        description="270 KB"
        interactive
        @click="opened = 'fatura-aralik.webp'"
      />
      <ui-file
        name="irsaliye.pdf"
        description="1,2 MB"
        interactive
        @click="opened = 'irsaliye.pdf'"
      />
    </div>
    <p class="ui-text-default text-muted-foreground">
      {{ opened ? `Önizleme: ${opened}` : 'Bir dosyaya dokunun' }}
    </p>
  </div>
</template>

<script>
const THUMB =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#f1f5f9"/><rect x="14" y="12" width="52" height="56" rx="3" fill="#fff" stroke="#cbd5e1"/><rect x="20" y="22" width="30" height="4" fill="#94a3b8"/><rect x="20" y="32" width="40" height="3" fill="#cbd5e1"/><rect x="20" y="40" width="40" height="3" fill="#cbd5e1"/><rect x="20" y="48" width="24" height="3" fill="#cbd5e1"/></svg>',
  )

export default {
  name: 'FileExample',
  data() {
    return { thumb: THUMB, opened: '' }
  },
}
</script>
