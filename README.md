# Enes Talay — Kişisel Portfolyo

C# / .NET, backend, veri ve yapay zeka odaklı çalışmalarımı sunan, React ve Vite ile geliştirilmiş Türkçe portfolyo.

**Canlı site:** https://enes-talay-portfolio.omerfarukkync.chatgpt.site

## Yerelde çalıştırma

Node.js 20.19+ veya desteklenen daha yeni bir sürüm gerekir.

```bash
npm ci
npm run dev
```

## Üretim derlemesi

```bash
npm run build
npm run preview
```

Statik çıktı `dist/` klasöründedir. Vercel için framework Vite, build komutu `npm run build`, çıktı klasörü `dist` olarak kullanılabilir.

## İçerik ve tasarım

- `src/App.jsx`: kişisel bilgiler, projeler, etkileşimler
- `src/App.css`: sayfa ve mobil stiller
- `src/index.css`: tipografi ve genel stiller
- `public/cv.pdf`: indirilebilir özgeçmiş
- `public/hero-sculpture.png`: bu proje için üretilmiş açılış görseli
- `index.html`: başlık, dil ve SEO açıklamaları

Proje filtreleri, klavyeyle kullanılabilen ayrıntı pencereleri, mobil menü, e-posta kopyalama ve hareket azaltma desteği içerir. İletişim bağlantısı ziyaretçinin e-posta uygulamasını açar.

## Tasarım referansı

Dennis Snellenberg'in portfolyosundaki büyük tipografi, geniş proje sunumları ve sinematik açılıştan esinlenen özgün uyarlama: https://dennissnellenberg.com/

Referansın kaynak kodu, fotoğrafları veya metinleri kopyalanmadı. Proje görselleri temsili arayüz konseptleridir; uygulama ekran görüntüsü değildir. İçerikler Enes Talay'ın CV'si ve GitHub projeleri esas alınarak hazırlanmıştır.
