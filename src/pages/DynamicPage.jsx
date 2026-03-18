import { useParams, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import { adminService } from '../services/adminService';

const DynamicPage = () => {
    const { t, i18n } = useTranslation();
    const isEn = i18n.language === 'en';
    const { slug } = useParams();

    // Redirect special pages to their React components
    if (slug === 'reklam') return <Navigate to="/reklam" replace />;
    if (slug === 'iletisim') return <Navigate to="/iletisim" replace />;
    if (slug === 'hakkimizda') return <Navigate to="/hakkimizda" replace />;

    const [page, setPage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        loadPage();
    }, [slug]);

    const loadPage = async () => {
        try {
            setLoading(true);
            setError(false);
            const data = await adminService.getPageBySlug(slug);
            if (data) {
                setPage(data);
            } else {
                setError(true);
            }
        } catch (err) {
            console.error('Error loading page:', err);
            setError(true);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[50vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (error || !page) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-4xl font-bold text-gray-800 mb-4">{t('page_not_found')}</h1>
                <p className="text-gray-600 mb-8">{t('page_not_found_desc')}</p>
                <a href="/" className="bg-primary text-white px-6 py-3 rounded-full hover:opacity-90 transition-opacity">
                    {t('return_home')}
                </a>
            </div>
        );
    }

    const displayTitle = (isEn && page.title_en) ? page.title_en : page.title;
    const displayContent = (isEn && page.content_en) ? page.content_en : page.content;
    const displayMetaTitle = (isEn && page.meta_title_en) ? page.meta_title_en : (page.meta_title || displayTitle);
    const displayMetaDescription = (isEn && page.meta_description_en) ? page.meta_description_en : page.meta_description;

    return (
        <div className="container mx-auto px-4 py-12">
            <SEO
                title={displayMetaTitle}
                description={displayMetaDescription || ''}
                url={`/${slug}`}
            />

            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 pb-4 border-b border-gray-100">
                    {displayTitle}
                </h1>

                <div
                    className="prose prose-lg max-w-none text-gray-700"
                    dangerouslySetInnerHTML={{ __html: displayContent }}
                />
            </div>
        </div>
    );
};

export default DynamicPage;
