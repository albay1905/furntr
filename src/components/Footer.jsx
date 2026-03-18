import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { fetchCategories, subscribeNewsletter } from '../services/api';
import { SOCIAL_MEDIA_LINKS } from '../constants/socialMedia';
import { slugify } from '../utils/slugify';
import apiClient from '../services/apiClient';
import { adminService } from '../services/adminService';

import { getSocialLinksFromSettings, getIcon } from '../utils/iconMapper';
import { useSiteSettings } from '../context/SiteSettingsContext';

const Footer = () => {
    const { t, i18n } = useTranslation();
    const isEn = i18n.language === 'en';
    const { settings, categories, loading } = useSiteSettings();
    const socialLinks = getSocialLinksFromSettings(settings); // Get normalized links

    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [message, setMessage] = useState('');
    const [footerSections, setFooterSections] = useState([]);
    const [sectionLinks, setSectionLinks] = useState({});
    const [pages, setPages] = useState([]);



    useEffect(() => {
        // Fetch Footer Sections and Links
        const loadFooterData = async () => {
            try {
                // 1. Get Sections
                const sectionsData = await adminService.getFooterSections();
                const safeSections = Array.isArray(sectionsData) ? sectionsData : (sectionsData?.data || []);
                const activeSections = safeSections.filter(s => s && s.is_active) || [];
                setFooterSections(activeSections);

                // 2. Get Links for each section
                const linksMap = {};
                for (const section of activeSections) {
                    if (section && section.type === 'custom_links') {
                        const links = await adminService.getFooterLinks(section.id);
                        const safeLinks = Array.isArray(links) ? links : (links?.data || []);
                        linksMap[section.id] = safeLinks.filter(l => l && l.is_active) || [];
                    }
                }
                setSectionLinks(linksMap);

                // 3. Get active pages for dynamic_pages sections
                const pagesData = await adminService.getPages();
                const safePages = Array.isArray(pagesData) ? pagesData : (pagesData?.data || []);
                const activePages = safePages.filter(p => p && p.is_active) || [];
                setPages(activePages);

            } catch (err) {
                console.error('Error loading footer data:', err);
            }
        };
        loadFooterData();
    }, []);

    const handleSubscribe = async () => {
        if (!email || !email.includes('@')) {
            setStatus('error');
            setMessage(t('email_error'));
            return;
        }

        setStatus('loading');

        try {
            await subscribeNewsletter(email);

            setStatus('success');
            setMessage(t('subscription_success'));
            setEmail('');

            // Reset message after 3 seconds
            setTimeout(() => {
                setStatus('idle');
                setMessage('');
            }, 3000);
        } catch (error) {
            console.error('Subscription error:', error);
            setStatus('error');
            setMessage(t('subscription_error'));
        }
    };

    return (
        <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div>
                        <a href="/" className="block mb-6">
                            {loading ? (
                                <div className="h-10 w-32 bg-gray-800 animate-pulse rounded"></div>
                            ) : settings.logo_desktop ? (
                                <img
                                    src={settings.logo_desktop}
                                    alt={settings.site_title || "Furntr"}
                                    className="h-10 object-contain"
                                    width="160"
                                    height="40"
                                    style={{ aspectRatio: '160/40' }}
                                />
                            ) : (
                                <span className="text-2xl font-bold tracking-tighter text-white">
                                    {settings.site_title || "Logo"}
                                </span>
                            )}
                        </a>
                        <p className="text-gray-400 mb-6 leading-relaxed break-words whitespace-pre-line">
                            {(isEn && settings.site_description_en) ? settings.site_description_en : (settings.site_description || "TÃ¼rkiye ve dÃ¼nyadan en gÃ¼ncel haberler, son dakika geliÅŸmeleri ve Ã¶zel dosyalar Furntr'de.")}
                        </p>
                        <div className="flex space-x-4">
                            {socialLinks.map((link, index) => {
                                const Icon = getIcon(link.platform);
                                return (
                                    <a key={index} href={link.url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all" aria-label={link.platform}>
                                        <Icon size={20} />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Dynamic Sections Loop */}
                    {footerSections.map(section => (
                        <div key={section.id}>
                            <h3 className="text-white font-bold text-lg mb-6">{(isEn && section.title_en) ? section.title_en : section.title}</h3>
                            <ul className={`space-y-${section.type === 'dynamic_categories' ? '3' : '4'}`}>
                                {section.type === 'dynamic_categories' ? (
                                    // Categories Logic
                                    categories.map((category) => (
                                        <li key={category.id || category.name}>
                                            <Link to={`/kategori/${category.slug || slugify(category.name)}`} className="hover:text-primary transition-colors">
                                                {(isEn && category.name_en) ? category.name_en : category.name}
                                            </Link>
                                        </li>
                                    ))
                                ) : section.type === 'dynamic_pages' ? (
                                    // Pages Logic
                                    pages.map((page) => (
                                        <li key={page.id}>
                                            <Link
                                                to={
                                                    page.slug === 'reklam' ? '/reklam' :
                                                        page.slug === 'iletisim' ? '/iletisim' :
                                                            page.slug === 'hakkimizda' ? '/hakkimizda' :
                                                                `/kurumsal/${page.slug}`
                                                }
                                                className="hover:text-primary transition-colors"
                                            >
                                                {(isEn && page.title_en) ? page.title_en : page.title}
                                            </Link>
                                        </li>
                                    ))
                                ) : (
                                    // Custom Links Logic
                                    sectionLinks[section.id]?.map(link => (
                                        <li key={link.id}>
                                            <a
                                                href={link.url}
                                                target={link.open_in_new_tab ? "_blank" : "_self"}
                                                rel={link.open_in_new_tab ? "noopener noreferrer" : ""}
                                                className="hover:text-primary transition-colors"
                                            >
                                                {(isEn && link.title_en) ? link.title_en : link.title}
                                            </a>
                                        </li>
                                    ))
                                )}
                            </ul>
                        </div>
                    ))}

                    {/* Newsletter */}
                    {settings.footer_show_newsletter !== 'false' && (
                        <div>
                            <h3 className="text-white font-bold text-lg mb-6">{t('newsletter')}</h3>
                            <p className="text-gray-400 mb-4">
                                {t('newsletter_desc')}
                            </p>
                            <div className="flex flex-col space-y-3">
                                <input
                                    type="email"
                                    placeholder={t('newsletter_placeholder')}
                                    aria-label={t('newsletter_placeholder')}
                                    className="bg-gray-800 border-none rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary outline-none disabled:opacity-50"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={status === 'loading'}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSubscribe()}
                                />
                                <button
                                    onClick={handleSubscribe}
                                    disabled={status === 'loading'}
                                    aria-label={t('subscribe')}
                                    className="bg-primary text-white font-bold py-3 rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                                >
                                    {status === 'loading' ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                            {t('subscribing')}
                                        </>
                                    ) : (
                                        t('subscribe')
                                    )}
                                </button>
                                {message && (
                                    <p className={`text-sm ${status === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                                        {message}
                                    </p>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm text-gray-500 mb-4 md:mb-0">
                        {settings.site_copyright || `Â© ${new Date().getFullYear()} Furntr. ${t('all_rights_reserved')}`}
                    </p>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
