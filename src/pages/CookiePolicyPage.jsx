import React, { useState, useEffect } from 'react';
import SEO from '../components/SEO';
import { adminService } from '../services/adminService';

const CookiePolicyPage = () => {
    const [pageData, setPageData] = useState(null);

    useEffect(() => {
        const fetchPage = async () => {
            try {
                const data = await adminService.getPageBySlug('cerez-politikasi');
                if (data) {
                    setPageData(data);
                }
            } catch (error) {
                console.error('Error loading page:', error);
            }
        };
        fetchPage();
    }, []);

    return (
        <div className="container mx-auto px-4 py-12">
            <SEO
                title={pageData?.meta_title || "Ã‡erez PolitikasÄ±"}
                description={pageData?.meta_description || "Furntr Ã‡erez (Cookie) PolitikasÄ±. Sitemizde kullanÄ±lan Ã§erezler ve kullanÄ±m amaÃ§larÄ± hakkÄ±nda bilgi alÄ±n."}
                url="/cerez-politikasi"
            />
            <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                {pageData?.content ? (
                    <div
                        className="prose prose-lg max-w-none text-gray-700"
                        dangerouslySetInnerHTML={{ __html: pageData.content }}
                    />
                ) : (
                    <>
                        <h1 className="text-3xl font-bold mb-8 text-gray-900">Ã‡erez (Cookie) PolitikasÄ±</h1>

                        <div className="prose prose-lg max-w-none text-gray-700">
                            <p>
                                Furntr olarak, kullanÄ±cÄ±larÄ±mÄ±zÄ±n deneyimini geliÅŸtirmek, web sitemizin verimli Ã§alÄ±ÅŸmasÄ±nÄ± saÄŸlamak
                                ve hizmetlerimizi kiÅŸiselleÅŸtirmek amacÄ±yla Ã§erezler (cookies) kullanmaktayÄ±z.
                            </p>

                            <h3>1. Ã‡erez Nedir?</h3>
                            <p>
                                Ã‡erezler, ziyaret ettiÄŸiniz web siteleri tarafÄ±ndan tarayÄ±cÄ±nÄ±z aracÄ±lÄ±ÄŸÄ±yla cihazÄ±nÄ±za veya aÄŸ sunucusuna
                                depolanan kÃ¼Ã§Ã¼k metin dosyalarÄ±dÄ±r.
                            </p>

                            <h3>2. KullanÄ±lan Ã‡erez TÃ¼rleri</h3>
                            <ul>
                                <li><strong>Zorunlu Ã‡erezler:</strong> Web sitesinin dÃ¼zgÃ¼n Ã§alÄ±ÅŸmasÄ± iÃ§in gerekli olan Ã§erezlerdir.</li>
                                <li><strong>Performans ve Analiz Ã‡erezleri:</strong> Sitenin nasÄ±l kullanÄ±ldÄ±ÄŸÄ±nÄ± analiz ederek performansÄ± artÄ±rmamÄ±za yardÄ±mcÄ± olur.</li>
                                <li><strong>Hedefleme ve Reklam Ã‡erezleri:</strong> Ä°lgi alanlarÄ±nÄ±za gÃ¶re size uygun reklamlar gÃ¶stermek iÃ§in kullanÄ±lÄ±r.</li>
                            </ul>

                            <h3>3. Ã‡erezlerin KullanÄ±m AmacÄ±</h3>
                            <p>
                                Ã‡erezleri; sitemizin iÅŸlevselliÄŸini ve performansÄ±nÄ± artÄ±rmak, gÃ¼venliÄŸi saÄŸlamak ve size daha iyi bir
                                haber deneyimi sunmak iÃ§in kullanÄ±yoruz.
                            </p>

                            <h3>4. Ã‡erez Tercihlerinin YÃ¶netimi</h3>
                            <p>
                                TarayÄ±cÄ±nÄ±zÄ±n ayarlarÄ±nÄ± deÄŸiÅŸtirerek Ã§erezlere iliÅŸkin tercihlerinizi kiÅŸiselleÅŸtirme imkanÄ±na sahipsiniz.
                                Ancak, Ã§erezleri devre dÄ±ÅŸÄ± bÄ±rakmanÄ±z durumunda sitemizin bazÄ± Ã¶zelliklerinin Ã§alÄ±ÅŸmayabileceÄŸini unutmayÄ±nÄ±z.
                            </p>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default CookiePolicyPage;
