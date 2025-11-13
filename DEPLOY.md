# 🚀 CaseSolver Online - Deployment Guide

## Hızlı Deploy (1 Dakika)

En hızlı deploy yöntemleri:

### 1. Vercel (En Kolay)
```bash
# Deploy script ile
./deploy.sh vercel

# Veya manuel
npm install -g vercel
vercel --prod
```

### 2. Netlify (Drag & Drop)
1. [netlify.com](https://netlify.com)'a git
2. "Deploy manually" tıkla
3. `case-solver-prototype` klasörünü sürükle
4. Deploy! ✨

### 3. GitHub Pages (Ücretsiz)
```bash
# Deploy script ile
./deploy.sh github

# Veya manuel
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/repo.git
git push -u origin main
# GitHub'da Settings > Pages > Source: main > /
```

## 📋 Deployment Seçenekleri Karşılaştırması

| Platform | Hız | Kolaylık | Ücretsiz | Özel Domain | SSL |
|----------|-----|----------|----------|-------------|-----|
| Vercel | ⚡ Hızlı | 😊 Kolay | ✅ | ✅ | ✅ |
| Netlify | ⚡ Hızlı | 😊 Kolay | ✅ | ✅ | ✅ |
| GitHub Pages | 🐌 Orta | 😐 Orta | ✅ | ✅ | ✅ |
| Firebase | ⚡ Hızlı | 😐 Orta | ✅ | ✅ | ✅ |
| Surge | ⚡ Hızlı | 😊 Kolay | ✅ | ❌ | ✅ |

## 🔧 Manuel Deploy Adımları

### Vercel Deploy
1. `npm install -g vercel` (CLI yükle)
2. `vercel login` (Hesap girişi)
3. `vercel --prod` (Deploy)
4. URL alırsınız!

### Netlify Deploy
1. `npm install -g netlify-cli` (CLI yükle)
2. `netlify login` (Hesap girişi)
3. `netlify deploy --prod --dir .` (Deploy)
4. URL alırsınız!

### GitHub Pages Deploy
1. GitHub'da repository oluştur
2. Dosyaları yükle:
   ```bash
   git init
   git add .
   git commit -m "Deploy"
   git branch -M main
   git remote add origin https://github.com/USERNAME/repo.git
   git push -u origin main
   ```
3. Settings > Pages > Source: main > /

## 🎮 Oyun Test

Deploy ettikten sonra:

1. **Oyunu Açın**: URL'e gidin
2. **Test Edin**: 
   - Loading screen görmeli (2 saniye)
   - Ana menü açılmalı
   - "Yeni Dava" butonu çalışmalı
   - Tüm bölümler açılabilmeli
   - Neon efektler görünmeli

## 🐛 Troubleshooting

### Vercel Hataları
```bash
# Node.js versiyonu kontrol et
node --version  # >=16 gerekli

# Package.json kontrol et
cat package.json

# Cache temizle
rm -rf node_modules package-lock.json
npm install
```

### Netlify Hataları
```bash
# Build command kontrol et
# netlify.toml'da publish: "."

# 404 hatası varsa
# _redirects dosyası ekle (SPA için)
```

### GitHub Pages Hataları
```bash
# gh-pages branch kullan
git checkout -b gh-pages
git push origin gh-pages

# Source: Deploy from a branch seç
# Branch: gh-pages, Folder: /root
```

## 📱 Mobile Test

Deploy ettikten sonra mobil test edin:

1. **Chrome DevTools** > Toggle device mode
2. **URL Test**: https://example.com (kendi URL'iniz)
3. **Responsive Kontrol**: 
   - Menu düğmeleri çalışmalı
   - Metin okunabilir olmalı
   - Touch friendly olmalı

## 🔗 Domain Bağlama

### Vercel
1. Dashboard > Domains
2. Add domain
3. DNS ayarla (CloudFlare önerilen)

### Netlify
1. Site settings > Domain management
2. Add custom domain
3. DNS ayarla

### GitHub Pages
1. Repository Settings > Pages
2. Custom domain girin
3. CNAME dosyası oluştur

## 📊 Performance İpuçları

### Minification (Opsiyonel)
```bash
# CSS minify
npx cleancss-cli -o styles.min.css styles/main.css

# JS minify
npx terser scripts/game.js -o scripts/game.min.js -c -m
```

### Image Optimization
- WebP format kullan
- Lazy loading ekle
- Compress et

### Caching
```javascript
// Cache headers (headers.json)
// Service Worker ekle
// CDN kullan (CloudFlare)
```

## 🛡️ Security Headers

### Vercel (vercel.json)
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" }
      ]
    }
  ]
}
```

### Netlify (_headers)
```
/*
  X-Frame-Options: DENY
  X-XSS-Protection: 1; mode=block
  X-Content-Type-Options: nosniff
```

## 📈 Analytics Ekleme

### Google Analytics
```html
<!-- index.html'e ekle -->
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Plausible Analytics
```html
<!-- Daha basit alternatif -->
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

## 🎯 Production Checklist

### Deploy Öncesi
- [ ] `index.html` güncellenmiş
- [ ] CSS/JS dosyaları minified değil (development OK)
- [ ] Favicon eklenmiş
- [ ] 404.html oluşturulmuş
- [ ] robots.txt ve sitemap.xml güncel

### Deploy Sonrası
- [ ] URL çalışıyor
- [ ] HTTPS aktif
- [ ] Mobile test yapıldı
- [ ] Loading screen gösteriliyor
- [ ] Tüm bölümler açılıyor
- [ ] Console'da hata yok

## 🚨 Son Aşama Kontrol

```bash
# Bu komutları çalıştırarak test edin:

# 1. Local test
npm run dev
# http://localhost:3000'e git, oyunu test et

# 2. Build test
npm run build
# dist/ klasörü oluşmalı

# 3. Serve test
npm run serve:build
# dist/ serve edilmeli
```

## 🎉 Tamamlandı!

Deployment başarılı! Artık CaseSolver Online oyununuz canlıda! 🎮

**Next Steps:**
1. Domain bağlayın (isteğe bağlı)
2. Analytics ekleyin
3. Social media preview hazırlayın
4. Oyuncu feedback toplayın

---

**Need Help?** 
- Deploy script kullanın: `./deploy.sh`
- Documentation okuyun: `README.md`
- Support için GitHub Issues açın

*Happy Deploying! 🚀*