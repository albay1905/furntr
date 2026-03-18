import React, { useState, useEffect } from 'react';
import SEO from '../components/SEO';
import { adminService } from '../services/adminService';

const ImprintPage = () => {
    const [pageData, setPageData] = useState(null);
    const [loading, setLoading] = useState(true);

    const defaultContent = `
        <h1 class="text-4xl font-bold mb-10 text-center">KÃ¼nye</h1>
        <div class="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-full">
                <h2 class="text-primary font-bold text-lg mb-4 uppercase tracking-wider border-b pb-2">Ä°mtiyaz Sahibi</h2>
                <div class="space-y-3">
                    <div>
                        <p class="font-semibold text-lg text-gray-900">Furntr Medya A.Å.</p>
                        <p class="text-gray-600 text-sm">AdÄ±na: Ahmet YÄ±lmaz</p>
                    </div>
                </div>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-full">
                <h2 class="text-primary font-bold text-lg mb-4 uppercase tracking-wider border-b pb-2">Genel YayÄ±n YÃ¶netmeni</h2>
                <div class="space-y-3">
                    <div>
                        <p class="font-semibold text-lg text-gray-900">Ahmet YÄ±lmaz</p>
                        <p class="text-gray-500 text-xs mt-0.5">ahmet@haberportalim.com</p>
                    </div>
                </div>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-full">
                <h2 class="text-primary font-bold text-lg mb-4 uppercase tracking-wider border-b pb-2">Hukuk DanÄ±ÅŸmanÄ±</h2>
                <div class="space-y-3">
                    <div>
                        <p class="font-semibold text-lg text-gray-900">Av. Mehmet Ã–z</p>
                    </div>
                </div>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-full">
                <h2 class="text-primary font-bold text-lg mb-4 uppercase tracking-wider border-b pb-2">Sorumlu YazÄ± Ä°ÅŸleri</h2>
                <div class="space-y-3">
                    <div>
                        <p class="font-semibold text-lg text-gray-900">AyÅŸe Demir</p>
                        <p class="text-gray-500 text-xs mt-0.5">ayse@haberportalim.com</p>
                    </div>
                </div>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-full">
                <h2 class="text-primary font-bold text-lg mb-4 uppercase tracking-wider border-b pb-2">Ä°letiÅŸim & Adres</h2>
                <div class="space-y-3">
                    <div>
                        <p class="font-semibold text-lg text-gray-900">Maslak Mah. BÃ¼yÃ¼kdere Cad.</p>
                        <p class="text-gray-600 text-sm">SarÄ±yer / Ä°stanbul</p>
                    </div>
                    <div>
                        <p class="font-semibold text-lg text-gray-900">Tel: +90 212 123 45 67</p>
                        <p class="text-gray-600 text-sm">E-posta: info@haberportalim.com</p>
                        <p class="text-gray-500 text-xs mt-0.5">KEP: haberportalim@hs01.kep.tr</p>
                    </div>
                </div>
            </div>
        </div>
        <div class="max-w-4xl mx-auto mt-12 bg-gray-50 p-8 rounded-lg text-sm text-gray-600 leading-relaxed border border-gray-200">
            <h3 class="font-bold text-gray-900 mb-2">Yasal UyarÄ±</h3>
            <p>
                Furntr web sitesinde yayÄ±nlanan haber, yazÄ±, resim ve fotoÄŸraflarÄ±n Fikir ve Sanat Eserleri Kanunu gereÄŸince izin alÄ±nmadan, kaynak gÃ¶sterilerek dahi iktibas edilmesi yasaktÄ±r. Sitede yer alan kÃ¶ÅŸe yazÄ±larÄ±nÄ±n sorumluluÄŸu yazarlarÄ±na aittir.
            </p>
            <p class="mt-2">
                Furntr, basÄ±n meslek ilkelerine uymaya sÃ¶z vermiÅŸtir.
            </p>
        </div>
    `;

    useEffect(() => {
        const fetchPage = async () => {
            try {
                const data = await adminService.getPageBySlug('kunye');
                if (data && data.content) {
                    setPageData(data);
                } else {
                    // Initialize if empty or not found
                    setPageData({
                        title: 'KÃ¼nye',
                        content: defaultContent,
                        meta_title: 'KÃ¼nye - Furntr',
                        meta_description: 'KÃ¼nye bilgileri.'
                    });

                    if (data) {
                        // Update existing with default if content empty
                        await adminService.updatePage(data.id, { content: defaultContent });
                    } else {
                        // Create new if not exists
                        await adminService.createPage({
                            title: 'KÃ¼nye',
                            slug: 'kunye',
                            content: defaultContent,
                            is_active: true,
                            meta_title: 'KÃ¼nye - Furntr',
                            meta_description: 'KÃ¼nye bilgileri.'
                        });
                    }
                }
            } catch (error) {
                console.error('Error loading page:', error);
                // Fallback
                setPageData({
                    title: 'KÃ¼nye',
                    content: defaultContent
                });
            } finally {
                setLoading(false);
            }
        };
        fetchPage();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen pt-20 pb-12 flex justify-center items-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container mx-auto px-4">
                <SEO
                    title={pageData?.meta_title || "KÃ¼nye"}
                    description={pageData?.meta_description || "Furntr kÃ¼nye bilgileri."}
                    url="/kunye"
                />

                <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: pageData?.content || defaultContent }} />
            </div>
        </div>
    );
};

export default ImprintPage;
