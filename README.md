# Seriden Dizilere · Nahit Boran

Matematiğin serilerinden kodun dizilerine: profesyonel, tek sayfalık portföy ve tanıtım sitesi.
(Önceki tren temalı "Algoritma Ekspresi" sitesinden bağımsız, yeni bir sürümdür; o siteye dokunulmamıştır.)

## Çalıştırma
`index.html` dosyasını tarayıcıda açman yeterli. Kurulum gerekmez.

## Klasör yapısı
- `index.html` – sayfa iskeleti (menü, giriş, hakkımda, hizmetler, PitchLab vaka çalışması, projeler, yetkinlikler, süreç, iletişim)
- `css/style.css` – tüm tasarım (açık/koyu mod işletim sistemine göre otomatik)
- `js/data.js` – tüm metinler. İçeriği değiştirmek için yalnızca bu dosyayı düzenle.
- `js/config.js` – Supabase bağlantı ayarları
- `supabase/mesajlar.sql` – mesaj tablosu kurulumu
- `js/main.js` – içerik çizimi, menü, animasyonlar, iletişim formu
- `assets/` – fotoğraflar ve PitchLab ekran görüntüsü

## İletişim formu ve mesajlar (Supabase)
Formdan gönderilen her mesaj Supabase'deki `mesajlar` tablosuna kaydedilir.
1. Supabase panelinde SQL Editor → New query → `supabase/mesajlar.sql` içeriğini yapıştır → Run (bir kez yeterli).
2. Ayarlar `js/config.js` içinde (Project URL + publishable anahtar).

Mesajları görmek için: Supabase → Table Editor → `mesajlar` tablosu,
ya da SQL Editor'de `select * from gelen_kutusu;` çalıştır. Okuduğun mesajın `okundu` alanını `true` yapabilirsin.
Ziyaretçiler yalnızca mesaj gönderebilir; mesajları sadece sen panelden görebilirsin.
`js/config.js` boş bırakılırsa form, ziyaretçinin e-posta uygulamasını açar.

## Yayın
Depo: https://github.com/durlanikboran18-cpu/seriden-dizilere · GitHub Pages: Settings → Pages → Branch: main / root.
