/**
 * Varsayılan Türkçe metinler (fewui bileşenleri).
 * İleride `en.js` vb. eklenebilir; `createI18n` messages ile birleştirilir.
 */
export default {
  ui: {
    button: {
      /** Yükleme sırasında ekran okuyucu / varsayılan `loading-text` */
      loading: 'Yükleniyor',
    },
    icon: {
      /** `show-accessible-name` açıkken `aria-label` (name = ikon adı, fa- öneki yok) */
      accessible: '{name} ikon',
    },
    alert: {
      /** Alert / Toast kapat düğmesi */
      dismiss: 'Kapat',
      /** Ekran okuyucu ton öneki — önem renge tek başına bırakılmaz (WCAG 1.4.1) */
      tone: { info: 'Bilgi', success: 'Başarılı', warning: 'Uyarı', danger: 'Hata' },
    },
    toast: {
      expand: '{count} bildirimi göster',
      collapse: 'Bildirimleri daralt',
      /** Daraltılmış grup özeti */
      groupCount: '{count} bildirim',
      /** Açılmış grup başlığı */
      groupHeading: '{count} bildirim',
    },
    dialog: {
      close: 'Kapat',
      back: 'Geri',
      unsavedTitle: 'Değişiklikler kaydedilmedi',
      unsavedDescription: 'Kapatırsanız kaydedilmemiş değişiklikler yoksayılır.',
      unsavedConfirm: 'Değişiklikleri yoksay',
    },
    guidance: {
      go: 'Devam',
      close: 'Kapat',
    },
    intro: {
      skip: 'Geç',
      next: 'Sonraki',
      finish: 'Başla',
      stepsAria: 'Tanıtım',
      carouselRole: 'karusel',
    },
    confirm: {
      ok: 'Tamam',
      cancel: 'İptal',
      /** Başlık yokken diyalog erişilebilir adı */
      fallbackAria: 'Onay',
    },
    tag: {
      /** Tag kapat düğmesi `aria-label` */
      remove: 'Etiketi kaldır',
    },
    fieldAction: {
      clear: 'Temizle',
      done: 'Tamam',
    },
    phone: {
      countryAria: 'Ülke kodu',
      placeholder: '5XX XXX XX XX',
    },
    password: {
      show: 'Şifreyi göster',
      hide: 'Şifreyi gizle',
      strength: {
        weak: 'Zayıf',
        fair: 'Orta',
        good: 'İyi',
        strong: 'Güçlü',
      },
    },
    pin: {
      ariaLabel: 'Doğrulama kodu',
      cell: '{n}. hane, toplam {total}',
    },
    progress: {
      ariaLabel: 'İlerleme',
    },
    select: {
      placeholder: 'Seçiniz',
      filterPlaceholder: 'Ara…',
      noResults: 'Sonuç bulunamadı',
      empty: 'Seçenek yok',
      loading: 'Yükleniyor…',
      clear: 'Seçimi temizle',
    },
    colorPicker: {
      triggerPlaceholder: 'Renk seçin',
      popoverTitle: 'Renk paleti',
      clear: 'Temizle',
      customHex: 'Özel renk (hex)',
    },
    iconPicker: {
      triggerPlaceholder: 'İkon seçin',
      popoverTitle: 'İkonlar',
      clear: 'Temizle',
      searchPlaceholder: 'İkon ara…',
      noResults: 'Sonuç bulunamadı',
    },
    datePicker: {
      placeholder: 'Tarih seçin',
      today: 'Bugün',
      yesterday: 'Dün',
      tomorrow: 'Yarın',
      prevMonth: 'Önceki ay',
      nextMonth: 'Sonraki ay',
    },
    dateRangePicker: {
      placeholder: 'Tarih aralığı seçin',
      selectEnd: 'Bitiş tarihini seçin',
      prevMonth: 'Önceki ay',
      nextMonth: 'Sonraki ay',
      quickAria: 'Hızlı tarih aralığı',
      today: 'Bugün',
      yesterday: 'Dün',
      tomorrow: 'Yarın',
      thisWeek: 'Bu hafta',
      thisMonth: 'Bu ay ({month})',
      thisYear: 'Bu yıl ({year})',
      lastMonth: 'Geçen ay ({month})',
    },
    timePicker: {
      placeholder: 'Saat seçin',
      hourAria: 'Saat',
      minuteAria: 'Dakika',
    },
    photo: {
      fallbackAlt: 'Görsel',
      previewAria: 'Görsel önizleme',
      prev: 'Önceki görsel',
      next: 'Sonraki görsel',
      counter: '{current} / {total}',
    },
    mediaViewer: {
      aria: 'Medya görüntüleyici',
      prev: 'Önceki',
      next: 'Sonraki',
      counter: '{current} / {total}',
      zoomIn: 'Yakınlaştır',
      zoomOut: 'Uzaklaştır',
      thumbnails: 'Tüm öğeler',
      noPreview: 'Bu dosya burada önizlenemiyor.',
    },
    photos: {
      more: '+{count}',
    },
    breadcrumb: {
      ariaLabel: 'Sayfa yolu',
      more: 'Gizlenen sayfaları göster',
    },
    pagination: {
      ariaLabel: 'Sayfalama',
      prev: 'Önceki sayfa',
      next: 'Sonraki sayfa',
      page: 'Sayfa {page}',
    },
    scrollArea: {
      ariaLabel: 'Kaydırılabilir alan',
    },
    command: {
      placeholder: 'Komut yazın veya arayın…',
      empty: 'Sonuç bulunamadı.',
      loading: 'Aranıyor…',
      label: 'Komut paleti',
    },
    chart: {
      empty: 'Gösterilecek veri yok',
      legend: 'Seriler',
      total: 'Toplam',
      category: 'Kategori',
      keyboardHint: 'Değerleri okumak için ok tuşlarını kullanın.',
    },
    resizable: {
      handle: 'Panelleri yeniden boyutlandır',
    },
    numberStepper: {
      decrease: 'Azalt',
      increase: 'Artır',
    },
    listItem: {
      clear: 'Temizle',
    },
    slider: {
      minThumb: 'En az',
      maxThumb: 'En çok',
    },
  },
}
