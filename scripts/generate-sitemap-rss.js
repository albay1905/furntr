import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Mock Data (Copying relevant parts since we can't easily import ES modules in this script context without setup)
// In a real app, you would import this or fetch from API
const categories = [
    "Medya", "GÃ¼ndem", "Politika", "Magazin", "Ekonomi", "Spor",
    "DÃ¼nya", "Teknoloji", "SaÄŸlÄ±k", "KÃ¼ltÃ¼r Sanat", "Otomobil", "Emlak"
];

const newsItems = [
    { id: 101, title: "Teknoloji devinden yapay zeka hamlesi: Yeni asistan tanÄ±tÄ±ldÄ±", category: "Teknoloji", summary: "DÃ¼nyanÄ±n Ã¶nde gelen teknoloji ÅŸirketi, bugÃ¼n dÃ¼zenlediÄŸi etkinlikte yeni yapay zeka asistanÄ±nÄ± tanÄ±ttÄ±." },
    { id: 102, title: "SaÄŸlÄ±klÄ± yaÅŸam iÃ§in 10 altÄ±n kural", category: "SaÄŸlÄ±k", summary: "Uzmanlar saÄŸlÄ±klÄ± bir yaÅŸam iÃ§in dikkat edilmesi gereken 10 temel kuralÄ± sÄ±raladÄ±." },
    { id: 103, title: "Borsa gÃ¼nÃ¼ yÃ¼kseliÅŸle kapattÄ±", category: "Ekonomi", summary: "BIST 100 endeksi gÃ¼nÃ¼ %1.5 artÄ±ÅŸla tamamladÄ±." },
    // ... Add more items if needed for full generation, for now using a subset for demo
];

const sliderItems = [
    { id: 1, title: "Merkez BankasÄ± faiz kararÄ±nÄ± aÃ§Ä±kladÄ±: Piyasalar nasÄ±l tepki verdi?", category: "Ekonomi" },
    { id: 2, title: "SÃ¼per Lig'de derbi heyecanÄ±: Muhtemel 11'ler belli oldu", category: "Spor" },
    // ...
];

const allNews = [...sliderItems, ...newsItems];
const SITE_URL = 'https://Furntr.com';

const slugify = (text) => {
    return text
        .toString()
        .toLowerCase()
        .replace(/\s+/g, '-')           // Replace spaces with -
        .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
        .replace(/\-\-+/g, '-')         // Replace multiple - with single -
        .replace(/^-+/, '')             // Trim - from start of text
        .replace(/-+$/, '');            // Trim - from end of text
};

const generateSitemap = () => {
    const staticUrls = [
        '/',
        '/tum-haberler',
        '/hakkimizda',
        '/kunye',
        '/iletisim',
        '/reklam',
        '/kariyer',
        '/kvkk',
        '/cerez-politikasi',
        '/video-galeri',
        '/foto-galeri'
    ];

    const categoryUrls = categories.map(cat => `/kategori/${slugify(cat)}`);

    const newsUrls = allNews.map(item => `/kategori/${slugify(item.category)}/${slugify(item.title)}`);

    const allUrls = [...staticUrls, ...categoryUrls, ...newsUrls];

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map(url => `  <url>
    <loc>${SITE_URL}${url}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>`).join('\n')}
</urlset>`;

    return sitemap;
};

const generateRSS = () => {
    const rssItems = allNews.slice(0, 20).map(item => `
    <item>
      <title><![CDATA[${item.title}]]></title>
      <link>${SITE_URL}/kategori/${slugify(item.category)}/${slugify(item.title)}</link>
      <description><![CDATA[${item.summary || item.title}]]></description>
      <pubDate>${new Date().toUTCString()}</pubDate>
      <guid>${SITE_URL}/kategori/${slugify(item.category)}/${slugify(item.title)}</guid>
    </item>`).join('\n');

    const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
<channel>
  <title>Furntr</title>
  <link>${SITE_URL}</link>
  <description>TÃ¼rkiye ve dÃ¼nyadan en gÃ¼ncel haberler, son dakika geliÅŸmeleri ve Ã¶zel dosyalar Furntr'de.</description>
  <language>tr</language>
  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${rssItems}
</channel>
</rss>`;

    return rss;
};

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, '../public');

// Ensure public dir exists
if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir);
}

// Write Sitemap
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), generateSitemap());
console.log('sitemap.xml generated');

// Write RSS
fs.writeFileSync(path.join(publicDir, 'rss.xml'), generateRSS());
console.log('rss.xml generated');
