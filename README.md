# Tekstil E-Ticaret Platformu

Modern web teknolojileri kullanılarak geliştirilmiş kapsamlı bir B2C Tekstil E-Ticaret Platformu uygulaması. MERN stack mimarisi temel alınarak inşa edilmiştir.

## Proje Hakkında
Bu proje, kullanıcıların (müşterilerin) ürünleri görüntüleyebileceği, filtreleyebileceği, sepetlerine ekleyebileceği ve sipariş oluşturabileceği; yöneticilerin (admin) ise ürün, kullanıcı ve sipariş yönetimini gerçekleştirebileceği tam teşekküllü bir eticaret sistemidir.

### Temel Özellikler
- **Kullanıcı İşlemleri:** Kayıt olma (Register), Giriş yapma (Login), Profil güncelleme.
- **Ürün Yönetimi:** Ürün listeleme, detay görüntüleme, kategorileme.
- **Alışveriş:** Sepete ürün ekleme, sepet güncelleme ve sipariş tamamlama.
- **Admin Paneli:** Sadece yetkili kullanıcılar için kullanıcı listeleme, ürün ekleme/düzenleme/silme, sipariş yönetimi ve genel istatistikleri görüntüleme.
- **Güvenlik:** JWT tabanlı kimlik doğrulama, bcrypt şifreleme.

### Kullanılan Teknolojiler

**Frontend (Client):**
- React 19
- Vite
- Tailwind CSS 3.3
- React Router DOM
- Axios
- Lucide React / React Icons

**Backend (Server):**
- Node.js
- Express.js 5.1
- MongoDB & Mongoose
- JSON Web Token (JWT)
- Bcrypt

---

## Kurulum ve Çalıştırma

### Gereksinimler
- Node.js (v18 veya üzeri önerilir)
- MongoDB veritabanı (yerel veya Atlas)

### Adım Adım Kurulum

**1. Depoyu Klonlayın:**
```bash
git clone <sizin-github-repo-url-adresiniz>
cd web_p_tekstil_2
```

**2. Gerekli Paketleri Yükleyin:**
Client ve Server klasörleri için ayrı ayrı bağımlılıkları (paketleri) indirmeniz gerekmektedir:
```bash
# Server paketleri için:
cd server
npm install

# Client paketleri için:
cd ../client
npm install
```

**3. Çevre Değişkenlerini Ayarlayın:**
`server` klasörü içerisinde `.env` adında bir dosya oluşturun ve şu bilgileri ekleyin:
```env
PORT=5000
MONGO_URI=mongodb+srv://<kullanici_adi>:<parola>@<cluster>.mongodb.net/<veritabani_adi>
JWT_SECRET=gizli_anahtarinizi_buraya_yazin
```
*Not: `MONGO_URI` kısmınızı kendi Atlas bağlantı dizeniz veya yerel MongoDB bağlantınız ile değiştirin.*

**4. Uygulamayı Başlatın:**

*Geliştirme Ortamı (Development) İçin:*
```bash
# Terminal 1 - Backend'i başlatın:
cd server
npm start # veya node server.js

# Terminal 2 - Frontend'i başlatın:
cd client
npm run dev
```

*Üretim Ortamı (Production) İçin:*
Backend, istemci (client) tarafındaki derlenmiş dosyaları otomatik sunacak şekilde ayarlanmıştır.
```bash
cd client
npm run build
cd ../server
node server.js
```
Tarayıcınızda `http://localhost:5000` adresine giderek uygulamayı görüntüleyebilirsiniz.

---

## API Dokümantasyonu
API endpoint'lerinin detaylı kullanımı ve frontend ile nasıl haberleştiği hakkındaki tam teknik bilgi için ana dizinde bulunan `GrupAdiAPI.yaml` OpenAPI/Swagger dosyasını inceleyebilirsiniz.
