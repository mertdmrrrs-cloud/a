# 🕵️ CaseSolver Online - Neoİstanbul Dedektif Oyunu

**CaseSolver Online**, tarayıcı tabanlı, hikaye odaklı, çok gelişmiş bir dedektif oyunu prototipidir. Oyuncular modern Neoİstanbul şehrinde karmaşık suç davalarını çözmeye çalışır, AI destekli karakterlerle etkileşime girer ve çok oyunculu modda diğer dedektiflerle işbirliği yapar.

## 🎯 Oyun Özellikleri

### 🕵️ Ana Özellikler
- **İnteraktif Delil Sistemi**: Görsel, dijital, fiziksel ve ses delillerini analiz et
- **AI Destekli Sorgu Sistemi**: Şüphelilerle diyalog kur, yalan tespiti yap
- **Gerçek Zamanlı Çok Oyunculu**: 2-6 oyuncu birlikte dava çözer
- **Zaman Kısıtlı Oyunlar**: 24 saat gerçek zamanında davaları çöz
- **Karmaşık Hikaye Yapısı**: Branching dialogue ile farklı sonuçlar

### 🤖 Yapay Zeka Özellikleri
- **Dynamic Story Generation**: Her dava benzersiz AI tarafından oluşturulur
- **Psychology Analysis**: Gerçekçi psikolojik analiz ve yalan tespiti
- **Character AI**: Dinamik karakter davranışları ve diyalog üretimi
- **Decision Engine**: Oyuncu kararlarına göre adaptif hikaye gelişimi

### 🎨 Cyber-Noir Atmosfer
- **Neoİstanbul Setting**: 2045 yılı cyberpunk şehir ortamı
- **Neon Visual Effects**: Gerçekçi neon ışık efektleri ve glow animasyonları
- **Dark Theme**: Siyah-gri renk paleti ile sinematik atmosfer
- **Atmosferik Müzik**: Lo-fi jazz ve ambient teknoloji sesleri

## 🚀 Hızlı Başlangıç

### Gereksinimler
- Modern web tarayıcısı (Chrome, Firefox, Safari, Edge)
- JavaScript etkin
- İnternet bağlantısı (font yükleme için)

### Kurulum
1. Projeyi bilgisayarınıza indirin
2. `case-solver-prototype` klasörünü açın
3. `index.html` dosyasını tarayıcınızda açın
4. Oyun otomatik olarak yüklenmeye başlayacak

## 🌐 Deployment Seçenekleri

### 1. Vercel Deploy (Önerilen - Hızlı)

```bash
# 1. Vercel CLI yükle
npm install -g vercel

# 2. Proje klasörüne git
cd case-solver-prototype

# 3. Deploy et
vercel --prod
```

**Vercel ile otomatik deployment:**
- [vercel.com](https://vercel.com) hesabı oluşturun
- GitHub repo'yu Vercel'e bağlayın
- Her push'ta otomatik deploy olur

### 2. Netlify Deploy

**A) Drag & Drop Yöntemi:**
1. [netlify.com](https://netlify.com) hesabı oluşturun
2. Sites sayfasında "Deploy manually" tıklayın
3. `case-solver-prototype` klasörünü sürükleyip bırakın
4. Instant deploy!

**B) CLI ile:**
```bash
# Netlify CLI yükle
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir .
```

### 3. GitHub Pages

1. GitHub'da yeni repository oluşturun
2. Bu projeyi repository'ye push edin:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/USERNAME/case-solver-online.git
   git push -u origin main
   ```
3. Repository Settings > Pages > Source: Deploy from branch
4. Branch: main, Folder: / (root)
5. Save edin

### 4. Firebase Hosting

```bash
# Firebase CLI yükle
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting

# Deploy
firebase deploy
```

### 5. Local Development Server

```bash
# Package.json'dan scriptleri çalıştır
npm install
npm run dev

# Veya Python ile
python -m http.server 3000

# Veya Node.js serve ile
npx serve -s . -p 3000
```

### Oynanış
1. **Ana Menü**: Oyun istatistiklerinizi görüntüleyin
2. **Yeni Dava**: Rastgele AI oluşturulmuş dava başlatın
3. **Çok Oyunculu**: Diğer dedektiflerle birlikte oynayın
4. **İnceleme**: Olay yerini keşfedin ve deliller toplayın
5. **Sorgu**: Şüphelilerle konuşun ve psikolojik analiz yapın
6. **Analiz**: İpuçlarını birleştirip suçluyu belirleyin

## 📁 Proje Yapısı

```
case-solver-prototype/
├── index.html                 # Ana oyun arayüzü
├── styles/
│   └── main.css              # Cyber-noir CSS stilleri
├── scripts/
│   ├── game.js               # Ana oyun mantığı
│   ├── ai.js                 # AI entegrasyonu
│   └── multiplayer.js        # Çok oyunculu sistem
└── README.md                 # Bu dosya
```

## 🎮 Oyun Bölümleri

### 1. Ana Menü
- Oyuncu istatistikleri
- Oyun modu seçimi
- Profil ve ayarlar erişimi

### 2. İnceleme Bölümü
- Vaka özeti ve arka plan
- Olay yeri interaktivitesi
- Hızlı delil erişimi

### 3. Delil Analizi
- Delil kategorileri (Görsel, Dijital, Fiziksel, Ses)
- Detaylı delil inceleme
- Güvenilirlik skorları

### 4. Sorgu Sistemi
- Şüpheli profilleri
- Önceden hazırlanan sorular
- Özel soru sorma
- Psikolojik analiz

### 5. Zaman Çizelgesi
- Kronolojik olay sıralama
- Delil kategorilendirme
- Doğrulama durumları

### 6. AI Analiz
- İpucu bağlantı haritası
- AI içgörüleri
- Suçlu olasılık hesaplamaları
- Karar zamanı

### 7. Çok Oyunculu Sohbet
- Gerçek zamanlı ekip iletişimi
- Oyuncu durumu takibi
- Sesli sohbet entegrasyonu

## 🤖 AI Sistemi Modülleri

### StoryGenerator
- Rastgele vaka başlık üretimi
- Karakter ve motivasyon oluşturma
- Zaman çizelgesi yaratımı
- Hikaye yapısı geliştirme

### EvidenceGenerator
- Gerçekçi delil üretimi
- Güvenilirlik analizi
- Autentiklik kontrolü
- Bağlantı analizi

### PsychologyAnalyzer
- Davranış analizi
- Yalan tespiti
- Duygusal durum değerlendirmesi
- Öneri üretimi

### DecisionEngine
- Şüpheli önceliklendirme
- Güven düzeyi hesaplama
- Eksik delil tespiti
- Karar önerileri

### DialogueGenerator
- Dinamik diyalog üretimi
- Karakter bazlı yanıtlar
- Vücut dili tahmini
- Takip soruları

## 👥 Karakterler

### Ana Şüpheliler (İlk Dava)
- **Dr. Zeynep Kurali**: AI Araştırmacısı (Ana Şüpheli)
- **Selin Akar**: Kurumsal Avukat
- **Mert Alkan**: Eski Hacker
- **Aylin Kıran**: Bağımsız Gazeteci
- **Prof. Derman Yılmaz**: Üniversite Profesörü

### Oyuncu Karakteri
- **Alex "Ghost" Demir**: 32 yaş, eski siber güvenlik uzmanı, şimdi freelance dedektif

## 🎨 Tasarım Sistemi

### Renk Paleti
- **Primary**: Neo Black (#1a1a1a)
- **Secondary**: Neo Gray (#2a2a2a)
- **Accent**: Neo Blue (#00bcd4)
- **Highlight**: Neo Purple (#ff4081)
- **Success**: Neo Green (#4caf50)
- **Warning**: Neo Orange (#ff9800)
- **Danger**: Neo Red (#f44336)

### Tipografi
- **Ana Font**: Orbitron (Futuristik başlıklar)
- **Yedek Font**: Roboto (Metin okunabilirliği)

### Animasyonlar
- Neon pulse efektleri
- Hover glow animasyonları
- Geçiş efektleri
- Loading spinner'ları
- Typing indicator'ları

## 🔧 Teknik Özellikler

### Frontend Teknolojileri
- **HTML5**: Modern semantik markup
- **CSS3**: Animasyonlar ve responsive tasarım
- **JavaScript ES6+**: Modüler yapı
- **Tailwind CSS**: Utility-first CSS framework

### Oyun Mimarisi
- **Modüler JavaScript**: Ayrık sorumluluk ilkesi
- **Event-Driven**: Olay tabanlı sistem
- **State Management**: Oyun durumu yönetimi
- **Component-Based**: Yeniden kullanılabilir bileşenler

### AI Entegrasyonu
- **Mock AI System**: Gerçek AI API'leri için hazır yapı
- **Simulated Processing**: AI analiz simülasyonu
- **Decision Trees**: Karar ağaçları
- **Pattern Recognition**: Desen tanıma algoritmaları

### Çok Oyunculu Altyapı
- **WebSocket Mock**: Gerçek zamanlı iletişim simülasyonu
- **Room Management**: Oda yönetimi sistemi
- **State Synchronization**: Oyun durumu senkronizasyonu
- **Player Management**: Oyuncu yönetimi

## 🎯 Geliştirme Planı

### Tamamlanan Özellikler ✅
- [x] Temel oyun arayüzü
- [x] Cyber-noir tema tasarımı
- [x] AI modül entegrasyonu
- [x] Çok oyunculu sohbet sistemi
- [x] Delil analizi sistemi
- [x] Sorgu mekanikleri
- [x] Zaman çizelgesi
- [x] Karakter sistemi

### Geliştirilmesi Gerekenler 🚧
- [ ] Gerçek WebSocket entegrasyonu
- [ ] Ses dosyası oynatma
- [ ] Gerçek AI API entegrasyonu
- [ ] Veritabanı entegrasyonu
- [ ] Kullanıcı kayıt sistemi
- [ ] Başarı sistemi ve rozetler
- [ ] Mobil responsive optimizasyon
- [ ] Çok dilli destek

## 🎮 Nasıl Oynanır

### Yeni Oyuncu İçin Rehber
1. **Başlangıç**: "Yeni Dava" butonuna tıklayın
2. **İnceleme**: Vaka özetini okuyun, olay yerini keşfedin
3. **Delil Toplama**: Deliller bölümünde farklı kategorilerdeki kanıtları inceleyin
4. **Sorgu**: Şüphelilerle konuşun, psikolojik analiz yapın
5. **Analiz**: Zaman çizelgesi ve bağlantı haritasını kullanın
6. **Karar**: Yeterli delil topladıktan sonra suçluyu belirleyin

### İleri Seviye İpuçları
- Her delilin güvenilirlik skoruna dikkat edin
- Psikolojik analiz sonuçlarını ciddiye alın
- Çok oyunculu modda ekip çalışması yapın
- Zamanlamayı takip edin, geri sayım kritik
- AI önerilerini dikkate alın ama körü körüne inanmayın

## 🔗 Bağlantılar

### İlham Kaynakları
- [L.A. Noire](https://team Bondi Games) - Sorgu sistemi
- [Sherlock Holmes: Crimes and Punishments](http://www.frogwares.com) - Delil analizi
- [Among Us](https://innersloth.com) - Oyuncu tartışması
- [Return of the Obra Dinn](https://paperspleplease.rocks) - Mantık zincirleri
- [Phoenix Wright: Ace Attorney](https://www.capcom.com) - Mahkeme sahneleri

### Teknoloji Referansları
- [Tailwind CSS](https://tailwindcss.com)
- [Orbitron Font](https://fonts.google.com/specimen/Orbitron)
- [WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket)

## 🤝 Katkıda Bulunma

Bu bir prototip projedir. Katkıda bulunmak için:

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/AmazingFeature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add some AmazingFeature'`)
4. Branch'inizi push edin (`git push origin feature/AmazingFeature`)
5. Pull Request açın

## 📝 Lisans

Bu proje eğitim amaçlı prototiptir. Ticari kullanım için özel izin gereklidir.

## 📞 İletişim

**Geliştirici**: MiniMax Agent  
**Proje**: CaseSolver Online  
**Tarih**: Kasım 2025  

---

**CaseSolver Online** - Neoİstanbul'da suçla mücadele etmeye hazır mısınız? 🕵️⚡

*"Gerçeği bulmak için delillere değil, delillerin söylediklerine kulak vermelisin." - Alex "Ghost" Demir*
