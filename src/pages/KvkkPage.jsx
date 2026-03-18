import React, { useState, useEffect } from 'react';
import SEO from '../components/SEO';
import { adminService } from '../services/adminService';

const KvkkPage = () => {
    const [pageData, setPageData] = useState(null);

    useEffect(() => {
        const fetchPage = async () => {
            try {
                const data = await adminService.getPageBySlug('kvkk');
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
                title={pageData?.meta_title || "KVKK AydÄ±nlatma Metni"}
                description={pageData?.meta_description || "Furntr KiÅŸisel Verilerin KorunmasÄ± Kanunu (KVKK) aydÄ±nlatma metni."}
                url="/kvkk"
            />
            <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                {pageData?.content ? (
                    <div
                        className="prose prose-lg max-w-none text-gray-700"
                        dangerouslySetInnerHTML={{ __html: pageData.content }}
                    />
                ) : (
                    <>
                        <h1 className="text-3xl font-bold mb-8 text-gray-900">KVKK AydÄ±nlatma Metni</h1>

                        <div className="prose prose-lg max-w-none text-gray-700">
                            <p>
                                Furntr olarak kiÅŸisel verilerinizin gÃ¼venliÄŸi hususuna azami hassasiyet gÃ¶stermekteyiz.
                                KiÅŸisel verileriniz 6698 sayÄ±lÄ± KiÅŸisel Verilerin KorunmasÄ± Kanunu ("KVKK") kapsamÄ±nda iÅŸlenmekte ve korunmaktadÄ±r.
                            </p>

                            <h3>1. Veri Sorumlusu</h3>
                            <p>
                                6698 sayÄ±lÄ± KiÅŸisel Verilerin KorunmasÄ± Kanunu uyarÄ±nca, kiÅŸisel verileriniz; veri sorumlusu olarak
                                Furntr Medya A.Å. tarafÄ±ndan aÅŸaÄŸÄ±da aÃ§Ä±klanan kapsamda iÅŸlenebilecektir.
                            </p>

                            <h3>2. KiÅŸisel Verilerin Ä°ÅŸlenme AmacÄ±</h3>
                            <p>
                                Toplanan kiÅŸisel verileriniz; hukuka ve dÃ¼rÃ¼stlÃ¼k kurallarÄ±na uygun, doÄŸru ve gerektiÄŸinde gÃ¼ncel,
                                belirli, aÃ§Ä±k ve meÅŸru amaÃ§lar iÃ§in, iÅŸlendikleri amaÃ§la baÄŸlantÄ±lÄ±, sÄ±nÄ±rlÄ± ve Ã¶lÃ§Ã¼lÃ¼ olarak iÅŸlenmektedir.
                            </p>

                            <h3>3. KiÅŸisel Verilerin AktarÄ±lmasÄ±</h3>
                            <p>
                                KiÅŸisel verileriniz, Kanun'un 8. ve 9. maddelerinde belirtilen kiÅŸisel veri iÅŸleme ÅŸartlarÄ± ve amaÃ§larÄ±
                                Ã§erÃ§evesinde, iÅŸ ortaklarÄ±mÄ±za, tedarikÃ§ilerimize, kanunen yetkili kamu kurumlarÄ±na ve Ã¶zel kiÅŸilere aktarÄ±labilecektir.
                            </p>

                            <h3>4. KiÅŸisel Veri ToplamanÄ±n YÃ¶ntemi ve Hukuki Sebebi</h3>
                            <p>
                                KiÅŸisel verileriniz, internet sitemiz, mobil uygulamalarÄ±mÄ±z, sosyal medya mecralarÄ±mÄ±z ve benzeri vasÄ±talarla
                                elektronik ortamda toplanmaktadÄ±r.
                            </p>

                            <h3>5. Veri Sahibinin HaklarÄ±</h3>
                            <p>
                                KVKK'nÄ±n 11. maddesi uyarÄ±nca veri sahipleri; kiÅŸisel veri iÅŸlenip iÅŸlenmediÄŸini Ã¶ÄŸrenme,
                                kiÅŸisel verileri iÅŸlenmiÅŸse buna iliÅŸkin bilgi talep etme, kiÅŸisel verilerin iÅŸlenme amacÄ±nÄ± ve
                                bunlarÄ±n amacÄ±na uygun kullanÄ±lÄ±p kullanÄ±lmadÄ±ÄŸÄ±nÄ± Ã¶ÄŸrenme haklarÄ±na sahiptir.
                            </p>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default KvkkPage;
