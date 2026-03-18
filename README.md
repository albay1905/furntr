# Furntr - GeliÅŸmiÅŸ Haber ve Bot Sistemi

Furntr, NestJS (Backend) ve React (Vite) ile geliÅŸtirilmiÅŸ, tamamen Ã¶zgÃ¼nleÅŸtirilmiÅŸ bir haber portalÄ± Ã§Ã¶zÃ¼mÃ¼dÃ¼r. Kendi sunucunuzda baÄŸÄ±msÄ±z olarak Ã§alÄ±ÅŸÄ±r ve yapay zeka desteÄŸi ile haber akÄ±ÅŸÄ±nÄ± yÃ¶netir.

## ğŸš€ Temel Ã–zellikler

-   **GeliÅŸmiÅŸ Haber BotlarÄ±:** AA, IHA ve DHA kaynaklarÄ±ndan otomatik haber Ã§ekme.
-   **Yapay Zeka (Gemini) Entegrasyonu:** Ã‡ekilen haberlerin SEO dostu ve Ã¶zgÃ¼n ÅŸekilde yeniden yazÄ±lmasÄ±.
-   **KapsamlÄ± YÃ¶netim Paneli:** Reklam yÃ¶netimi, kategori eÅŸleÅŸtirme, bot kontrolleri ve site ayarlarÄ±.
-   **SEO Dostu Mimari:** Otomatik slug nesli, meta etiketleri ve hÄ±zlÄ± sayfa yÃ¼kleme.
-   **Video ve Foto Galeri:** Multimedya iÃ§erik desteÄŸi.

## ğŸ› ï¸ Kurulum

### 1. Gereksinimler
-   Node.js (v18.0.0+)
-   MySQL veya PostgreSQL
-   NPM veya Yarn

### 2. Repoyu KlonlayÄ±n
```bash
git clone [repository-url]
cd Furntr-son
```

### 3. BaÄŸÄ±mlÄ±lÄ±klarÄ± YÃ¼kleyin
```bash
npm install
cd backend && npm install
```

### 4. Ortam DeÄŸiÅŸkenlerini (ENV) AyarlayÄ±n
`backend/.env` dosyasÄ±nÄ± oluÅŸturun ve veritabanÄ± bilgilerinizi girin:
```env
DATABASE_URL="mysql://root:password@localhost:3306/Furntr"
JWT_SECRET="guclu_bir_secret_anahtar"
AI_API_KEY="opsiyonel-gemini-anahtari"
```

Frontend iÃ§in kÃ¶k dizindeki `.env` dosyasÄ±nÄ± dÃ¼zenleyin:
```env
VITE_API_URL="http://localhost:5000"
```

### 5. VeritabanÄ±nÄ± HazÄ±rlayÄ±n
```bash
cd backend
npx prisma db push
```

### 6. UygulamayÄ± BaÅŸlatÄ±n
**Windows iÃ§in:**
KÃ¶k dizindeki `run_all.bat` dosyasÄ±nÄ± Ã§alÄ±ÅŸtÄ±rÄ±n.

**Manuel BaÅŸlatma:**
```bash
# Terminal 1: Backend
cd backend && npm run start:dev

# Terminal 2: Frontend
npm run dev
```

## âš™ï¸ YapÄ±landÄ±rma

Site yayÄ±na geÃ§tikten sonra `/admin/settings` sayfasÄ±na giderek ÅŸu ayarlarÄ± yapabilirsiniz:
-   **Gemini API Key:** Haberlerin otomatik AI ile yazÄ±lmasÄ± iÃ§in gereklidir.
-   **Logo & Favicon:** Sitenin gÃ¶rsel kimliÄŸini panelden yÃ¼kleyebilirsiniz.
-   **Bot Mappings:** BotlarÄ±n hangi sayfadan hangi kategoriye haber Ã§ekeceÄŸini belirleyebilirsiniz.

## ğŸ“„ Lisans

Bu proje Furntr ekibi tarafÄ±ndan geliÅŸtirilmiÅŸtir. Ä°zinsiz kopyalanamaz ve daÄŸÄ±tÄ±lamaz.