import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  tr: {
    translation: {
      "latest_news": "Son Haberler",
      "search": "Ara...",
      "categories": "Kategoriler",
      "home": "Ana Sayfa",
      "read_more": "Devamını Oku",
      "gallery": "Fotoğraf",
      "video": "Video",
      "no_content": "İçerik bulunamadı.",
      "related_news": "İLGİLİ HABERLER",
      "tags": "Etiketler",
      "views": "görüntülenme",
      "author": "Yazar",
      "date": "Tarih",
      "all": "Tümü",
      "lang_tr": "TR",
      "lang_en": "ENG",
      "newsletter": "Bülten",
      "newsletter_desc": "Gündemden haberdar olmak için bültenimize abone olun.",
      "newsletter_placeholder": "E-posta adresiniz",
      "subscribe": "Abone Ol",
      "subscribing": "Gönderiliyor...",
      "subscription_success": "Bültenimize başarıyla abone oldunuz!",
      "subscription_error": "Bir hata oluştu. Lütfen tekrar deneyin.",
      "email_error": "Lütfen geçerli bir e-posta adresi giriniz.",
      "all_rights_reserved": "Tüm hakları saklıdır.",
      "breaking_news": "Son Dakika",
      "see_all": "Tümünü Gör",
      "multimedia_section": "Multimedya Bölümü",
      "video_gallery_empty": "Video Galerisi",
      "photo_gallery_empty": "Foto Galerisi",
      "sponsored": "Sponsorlu",
      "ad": "Reklam",
      "news_suffix": "Haberleri",
      "loading_more": "Daha fazla haber yükleniyor...",
      "no_news_in_category": "Bu kategoride henüz haber bulunmamaktadır.",
      "search_results_for": "\"{{query}}\" için Arama Sonuçları",
      "total_results": "Toplam {{count}} sonuç bulundu.",
      "searching": "Aranıyor...",
      "no_search_results": "Aradığınız kriterlere uygun sonuç bulunamadı.",
      "return_home": "Anasayfaya Dön",
      "news": "Haberler",
      "videos": "Videolar",
      "photo_galleries": "Foto Galeriler",
      "all_news_viewed": "Tüm haberler görüntülendi.",
      "recommended_galleries": "Önerilen Galeriler",
      "all_galleries_viewed": "Tüm galeriler görüntülendi.",
      "all_content_viewed": "Tüm içerikler görüntülendi.",
      "page_not_found": "Sayfa Bulunamadı",
      "page_not_found_desc": "Aradığınız sayfa mevcut değil veya kaldırılmış olabilir.",
      "contact_us": "İletişim",
      "about_us": "Hakkımızda",
      "send_message": "Mesaj Gönder",
      "name_label": "Adınız Soyadınız",
      "email_label": "E-posta Adresiniz",
      "subject_label": "Konu",
      "message_label": "Mesajınız",
      "sending": "Gönderiliyor...",
      "message_success": "Mesajınız başarıyla gönderildi.",
      "message_error": "Mesaj gönderilirken bir hata oluştu."
    }
  },
  en: {
    translation: {
      "latest_news": "Latest News",
      "search": "Search...",
      "categories": "Categories",
      "home": "Home",
      "read_more": "Read More",
      "gallery": "Photo",
      "video": "Video",
      "no_content": "No content found.",
      "related_news": "Related News",
      "tags": "Tags",
      "views": "Views",
      "author": "Author",
      "date": "Date",
      "all": "All",
      "lang_tr": "TR",
      "lang_en": "ENG"
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag', 'path', 'subdomain'],
      caches: ['localStorage'],
    }
  });

export default i18n;
