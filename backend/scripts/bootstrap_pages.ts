import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function bootstrap() {
    const pages = [
        {
            title: 'Ã‡erez PolitikasÄ±',
            slug: 'cerez-politikasi',
            content: '<h1>Ã‡erez PolitikasÄ±</h1><p>Bu web sitesi, size en iyi deneyimi sunmak iÃ§in Ã§erezleri kullanÄ±r...</p>',
            meta_title: 'Ã‡erez PolitikasÄ± - Furntr',
            meta_description: 'Furntr Ã§erez kullanÄ±mÄ± ve politikalarÄ± hakkÄ±nda bilgi edinin.'
        },
        {
            title: 'Kurumsal Kimlik',
            slug: 'kurumsal-kimlik',
            content: '<h1>Kurumsal Kimlik</h1><p>Furntr, tarafsÄ±z ve hÄ±zlÄ± haber anlayÄ±ÅŸÄ±yla yanÄ±nÄ±zda...</p>',
            meta_title: 'Kurumsal Kimlik - Furntr',
            meta_description: 'Furntr kurumsal vizyonu ve kimliÄŸi.'
        },
        {
            title: 'Gizlilik PolitikasÄ±',
            slug: 'gizlilik-politikasi',
            content: '<h1>Gizlilik PolitikasÄ±</h1><p>Verilerinizin gizliliÄŸi bizim iÃ§in Ã¶nemlidir...</p>',
            meta_title: 'Gizlilik PolitikasÄ± - Furntr',
            meta_description: 'Furntr gizlilik ve veri gÃ¼venliÄŸi politikasÄ±.'
        },
        {
            title: 'KullanÄ±m ÅartlarÄ±',
            slug: 'kullanim-sartlari',
            content: '<h1>KullanÄ±m ÅartlarÄ±</h1><p>Web sitemizi kullanarak aÅŸaÄŸÄ±daki ÅŸartlarÄ± kabul etmiÅŸ sayÄ±lÄ±rsÄ±nÄ±z...</p>',
            meta_title: 'KullanÄ±m ÅartlarÄ± - Furntr',
            meta_description: 'Furntr web sitesi kullanÄ±m koÅŸullarÄ± ve ÅŸartlarÄ±.'
        }
    ];

    console.log('Bootstrapping pages...');
    for (const page of pages) {
        await prisma.page.upsert({
            where: { slug: page.slug },
            update: {},
            create: page
        });
        console.log(`- ${page.title} handled.`);
    }
}

bootstrap()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
