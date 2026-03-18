import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Image as ImageIcon, Video, AlertTriangle, Eye, Trash2, X, RefreshCw } from 'lucide-react';

import { adminService } from '../../services/adminService';
import { useAuth } from '../../context/AuthContext';
import { slugify } from '../../utils/slugify';
import { getOptimizedImageUrl } from '../../utils/imageUtils';
import { getYouTubeId } from '../../utils/videoUtils';
import RichTextEditor from '../../components/RichTextEditor';
import TagSelector from '../../components/admin/TagSelector';
import SeoPreview from '../../components/admin/SeoPreview';
import SocialDrafts from '../../components/admin/SocialDrafts';

const NewsEditPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const isEditing = !!id;
    const [loading, setLoading] = useState(isEditing);
    const [saving, setSaving] = useState(false);
    const [duplicateWarning, setDuplicateWarning] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [manualSlug, setManualSlug] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const [formData, setFormData] = useState({
        title: '',
        title_en: '',
        slug: '',
        summary: '',
        summary_en: '',
        content: '',
        content_en: '',
        category: 'gundem',
        image_url: '',
        is_published: false,
        is_sticky: false,
        video_url: '',
        seo_title: '',
        seo_title_en: '',
        seo_description: '',
        seo_description_en: '',
        seo_keywords: '',
        seo_keywords_en: '',
        social_posts: null
    });

    const [activeTab, setActiveTab] = useState('tr'); // 'tr' or 'en'
    const [headlineSlot, setHeadlineSlot] = useState(null);
    const [selectedTagIds, setSelectedTagIds] = useState([]);

    const [categories, setCategories] = useState([]);

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        try {
            const data = await adminService.getCategories();
            if (data && data.length > 0) {
                setCategories(data);
            } else {
                // Fallback if no categories in DB yet
                setCategories([
                    { name: 'Gündem', slug: 'gundem' },
                    { name: 'Spor', slug: 'spor' },
                    { name: 'Ekonomi', slug: 'ekonomi' },
                    { name: 'Magazin', slug: 'magazin' },
                    { name: 'Dünya', slug: 'dunya' },
                    { name: 'Teknoloji', slug: 'teknoloji' },
                    { name: 'Sağlık', slug: 'saglik' }
                ]);
            }
        } catch (error) {
            console.error('Error loading categories:', error);
            // Fallback list
            setCategories([
                { name: 'Gündem', slug: 'gundem' },
                { name: 'Spor', slug: 'spor' },
                { name: 'Ekonomi', slug: 'ekonomi' },
                { name: 'Magazin', slug: 'magazin' },
                { name: 'Dünya', slug: 'dunya' },
                { name: 'Teknoloji', slug: 'teknoloji' },
                { name: 'Sağlık', slug: 'saglik' }
            ]);
        }
    };

    useEffect(() => {
        if (isEditing) {
            loadNews();
        }
    }, [id]);

    const loadNews = async () => {
        try {
            const data = await adminService.getNews(id);

            // if (error) throw error; // adminService throws on error

            // Check if news is in headlines
            const slot = await adminService.getHeadlineByNewsId(id);
            setHeadlineSlot(slot);

            // Load tags
            const tags = await adminService.getNewsTags(id);
            setSelectedTagIds(tags || []);

            // Map DB columns to UI state
            const generatedSlug = slugify(data.title || '');
            const hasCustomSlug = data.slug && data.slug !== generatedSlug;

            // Destructure is_slider to prevent it from being spread into formData
            const { is_slider, published_at, ...restData } = data;

            setFormData({
                ...restData,
                // Ensure slug is populated
                slug: data.slug || generatedSlug,
                // If published_at is set, it's published.
                is_published: !!published_at,
                // Map headline presence to is_sticky (overrides is_slider)
                is_sticky: !!slot,
                seo_title: data.seo_title || data.title || '',
                seo_title_en: data.seo_title_en || data.title_en || '',
                seo_description: data.seo_description || data.summary || '',
                seo_description_en: data.seo_description_en || data.summary_en || '',
                seo_keywords: data.seo_keywords || '',
                seo_keywords_en: data.seo_keywords_en || '',
                social_posts: data.social_posts || null
            });

            // If the saved slug is different from what we would generate, 
            // it means the user manually set it. Enable manual mode.
            if (hasCustomSlug) {
                setManualSlug(true);
            }
        } catch (error) {
            console.error('Error loading news:', error);
            setMessage({ type: 'error', text: 'Haber yüklenemedi.' });
        } finally {
            setLoading(false);
        }
    };

    const togglePublish = () => {
        setFormData(prev => ({ ...prev, is_published: !prev.is_published }));
    };

    const handleTitleChange = async (e) => {
        const title = e.target.value;

        // Auto-generate slug if Manual Mode is OFF
        if (!manualSlug) {
            const slug = slugify(title);
            setFormData(prev => ({
                ...prev,
                title,
                slug,
                // Auto-sync SEO Title if it was empty or same as previous title
                seo_title: (!prev.seo_title || prev.seo_title === prev.title) ? title : prev.seo_title
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                title,
                seo_title: (!prev.seo_title || prev.seo_title === prev.title) ? title : prev.seo_title
            }));
        }

        // Debounce or just check on significant change?
        if (title.length > 10) {
            checkDuplicate(title);
        } else {
            setDuplicateWarning(null);
        }
    };

    const checkDuplicate = async (title) => {
        try {
            const duplicate = await adminService.checkDuplicateNews(title, id);
            if (duplicate) {
                setDuplicateWarning(`Dikkat: "${title}" başlığına benzer başka bir haber var (ID: ${duplicate.id}).`);
            } else {
                setDuplicateWarning(null);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage({ type: '', text: '' });

        try {
            // Map UI state back to DB columns
            const dbPayload = {
                title: formData.title,
                title_en: formData.title_en,
                summary: formData.summary,
                summary_en: formData.summary_en,
                content: formData.content,
                content_en: formData.content_en,
                category: formData.category,
                media_type: formData.media_type || 'image',
                image_url: formData.image_url,
                video_url: formData.video_url,
                slug: formData.slug,

                // DATA MAPPING
                published_at: formData.is_published ? new Date().toISOString() : null,
                is_slider: formData.is_sticky,

                author_id: !isEditing ? user?.id : undefined,
                updater_id: user?.id,

                // SEO Fields
                seo_title: formData.seo_title || formData.title,
                seo_title_en: formData.seo_title_en || formData.title_en,
                seo_description: formData.seo_description || formData.summary || '',
                seo_description_en: formData.seo_description_en || formData.summary_en || '',
                seo_keywords: formData.seo_keywords,
                seo_keywords_en: formData.seo_keywords_en,
                social_posts: formData.social_posts
            };

            // AUTO-THUMBNAIL LOGIC
            if (!dbPayload.image_url && dbPayload.video_url) {
                const yId = getYouTubeId(dbPayload.video_url);
                if (yId) {
                    dbPayload.image_url = `https://img.youtube.com/vi/${yId}/hqdefault.jpg`;
                }
            }

            let result;
            const trySave = async (payload) => {
                if (isEditing) {
                    const data = await adminService.updateNews(id, payload);
                    return data;
                } else {
                    const data = await adminService.createNews(payload);
                    return data;
                }
            };

            try {
                result = await trySave(dbPayload);

                // Log Activity
                if (result) {
                    const action = isEditing ? 'UPDATE' : 'CREATE';
                    const desc = isEditing ? `Haber güncellendi: ${formData.title}` : `Yeni haber oluşturuldu: ${formData.title}`;
                    adminService.logActivity(action, 'NEWS', desc, result.id).catch(console.error);
                }
            } catch (error) {
                // RETRY LOGIC: If 'media_type' column is missing, remove it and try again.
                if (error.message && error.message.includes('media_type')) {
                    const fallbackPayload = { ...dbPayload };
                    delete fallbackPayload.media_type;
                    result = await trySave(fallbackPayload);

                    if (result) {
                        const action = isEditing ? 'UPDATE' : 'CREATE';
                        const desc = isEditing ? `Haber güncellendi (Retry): ${formData.title}` : `Yeni haber oluşturuldu (Retry): ${formData.title}`;
                        adminService.logActivity(action, 'NEWS', desc, result.id).catch(console.error);
                    }
                } else {
                    throw error;
                }
            }

            // HEADLINE MANAGEMENT
            const newsId = result?.id || id;
            if (formData.is_sticky) {
                if (!headlineSlot) {
                    const nextSlot = await adminService.getNextAvailableHeadlineSlot();
                    if (nextSlot <= 20) {
                        await adminService.addToHeadline(newsId, nextSlot);
                    } else {
                        setMessage({ type: 'warning', text: 'Haber kaydedildi ancak tüm manşet slotları dolu (maksimum 20).' });
                    }
                }
            } else {
                if (headlineSlot) {
                    await adminService.removeFromHeadline(headlineSlot);
                }
            }

            // Save Tags
            if (selectedTagIds) {
                await adminService.updateNewsTags(newsId, selectedTagIds);
            }

            setMessage({ type: 'success', text: 'Haber başarıyla kaydedildi.' });
            if (!isEditing) {
                setTimeout(() => navigate('/admin/news'), 1000);
            }
        } catch (error) {
            console.error('Error saving news:', error);
            setMessage({ type: 'error', text: 'Kaydedilirken hata oluştu: ' + error.message });
        } finally {
            setSaving(false);
        }
    };

    const cleanHTML = () => {
        if (!formData.content) return;
        
        const cleaned = formData.content
            .replace(/\s(style|class|id|width|height)="[^"]*"/gi, '')
            .replace(/<div[^>]*>/gi, '<p>')
            .replace(/<\/div>/gi, '</p>')
            .replace(/<span[^>]*>/gi, '')
            .replace(/<\/span>/gi, '')
            .replace(/&nbsp;/g, ' ')
            .replace(/<p>\s*<\/p>/gi, '')
            .replace(/<p>\s*<p>/gi, '<p>')
            .replace(/<\/p>\s*<\/p>/gi, '</p>')
            .trim();
        
        setFormData(prev => ({ ...prev, content: cleaned }));
        alert('İçerik temizlendi. Lütfen kontrol edip kaydedin.');
    };

    if (loading) return <div className="p-8 text-center">Yükleniyor...</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                    <button onClick={() => navigate('/admin/news')} className="flex items-center text-gray-500 hover:text-gray-800 transition-colors">
                        <ArrowLeft size={20} className="mr-1" />
                        <span>Listeye Dön</span>
                    </button>
                    <h1 className="text-2xl font-bold text-gray-800">{isEditing ? 'Haberi Düzenle' : 'Yeni Haber Ekle'}</h1>
                </div>
            </div>

            {message.text && (
                <div className={`p-4 rounded-lg mb-6 ${message.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                    {message.text}
                </div>
            )}

            {formData.ai_model && (
                <div className={`p-3 rounded-lg mb-6 border flex items-center justify-between ${
                    formData.ai_model === 'Gemini' ? 'bg-purple-50 border-purple-100 text-purple-700' :
                    formData.ai_model === 'Groq' ? 'bg-orange-50 border-orange-100 text-orange-700' :
                    'bg-green-50 border-green-100 text-green-700'
                }`}>
                    <div className="flex items-center">
                        <span className="text-xl mr-2">🤖</span>
                        <div>
                            <p className="text-sm font-bold">Yapay Zeka Düzenlemesi Aktif</p>
                            <p className="text-xs opacity-80">Bu haber <strong>{formData.ai_model}</strong> modeli tarafından özgünleştirilmiştir.</p>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex border-b border-gray-200 mb-6">
                <button
                    type="button"
                    onClick={() => setActiveTab('tr')}
                    className={`px-6 py-3 font-medium text-sm transition-colors border-b-2 ${
                        activeTab === 'tr' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                >
                    🇹🇷 Türkçe
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab('en')}
                    className={`px-6 py-3 font-medium text-sm transition-colors border-b-2 ${
                        activeTab === 'en' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                >
                    🇺🇸 English
                </button>
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 space-y-6">
                    {activeTab === 'tr' ? (
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Başlık (TR)</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.title}
                                    onChange={handleTitleChange}
                                    className={`w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary ${duplicateWarning ? 'border-yellow-400 focus:ring-yellow-400' : 'border-gray-300'}`}
                                    placeholder="Haber başlığı..."
                                />
                                {duplicateWarning && (
                                    <p className="mt-1 text-xs text-yellow-600 flex items-center">
                                        <AlertTriangle size={12} className="mr-1" />
                                        {duplicateWarning}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Özet (TR)</label>
                                <textarea
                                    value={formData.summary}
                                    onChange={(e) => setFormData(prev => ({ ...prev, summary: e.target.value }))}
                                    rows={3}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                                    placeholder="Kısa özet..."
                                />
                            </div>

                            <div>
                                <div className="flex justify-between items-center mb-1">
                                    <label className="block text-sm font-medium text-gray-700">İçerik (TR)</label>
                                    <button type="button" onClick={cleanHTML} className="text-xs text-primary hover:underline flex items-center">
                                        <RefreshCw size={12} className="mr-1" /> HTML Temizle
                                    </button>
                                </div>
                                <RichTextEditor
                                    value={formData.content}
                                    onChange={(content) => setFormData(prev => ({ ...prev, content }))}
                                />
                            </div>

                            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 space-y-4">
                                <h3 className="font-semibold text-gray-800 text-sm flex items-center">🔎 SEO Ayarları (TR)</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-700 mb-1">SEO Başlığı (TR)</label>
                                        <input
                                            type="text"
                                            value={formData.seo_title}
                                            onChange={(e) => setFormData({ ...formData, seo_title: e.target.value })}
                                            className="w-full px-3 py-2 border rounded-lg text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-700 mb-1">SEO Anahtar Kelimeler (TR)</label>
                                        <input
                                            type="text"
                                            value={formData.seo_keywords}
                                            onChange={(e) => setFormData({ ...formData, seo_keywords: e.target.value })}
                                            className="w-full px-3 py-2 border rounded-lg text-sm"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1">SEO Açıklaması (TR)</label>
                                    <textarea
                                        value={formData.seo_description}
                                        onChange={(e) => setFormData({ ...formData, seo_description: e.target.value })}
                                        rows={2}
                                        className="w-full px-3 py-2 border rounded-lg text-sm"
                                    />
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Title (EN)</label>
                                <input
                                    type="text"
                                    value={formData.title_en}
                                    onChange={(e) => setFormData(prev => ({ ...prev, title_en: e.target.value }))}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                                    placeholder="English title..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Summary (EN)</label>
                                <textarea
                                    value={formData.summary_en}
                                    onChange={(e) => setFormData(prev => ({ ...prev, summary_en: e.target.value }))}
                                    rows={3}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                                    placeholder="English summary..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Content (EN)</label>
                                <RichTextEditor
                                    value={formData.content_en}
                                    onChange={(content) => setFormData(prev => ({ ...prev, content_en: content }))}
                                />
                            </div>

                            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 space-y-4">
                                <h3 className="font-semibold text-gray-800 text-sm flex items-center">🔎 SEO Settings (EN)</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-700 mb-1">SEO Title (EN)</label>
                                        <input
                                            type="text"
                                            value={formData.seo_title_en}
                                            onChange={(e) => setFormData({ ...formData, seo_title_en: e.target.value })}
                                            className="w-full px-3 py-2 border rounded-lg text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-700 mb-1">SEO Keywords (EN)</label>
                                        <input
                                            type="text"
                                            value={formData.seo_keywords_en}
                                            onChange={(e) => setFormData({ ...formData, seo_keywords_en: e.target.value })}
                                            className="w-full px-3 py-2 border rounded-lg text-sm"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1">SEO Description (EN)</label>
                                    <textarea
                                        value={formData.seo_description_en}
                                        onChange={(e) => setFormData({ ...formData, seo_description_en: e.target.value })}
                                        rows={2}
                                        className="w-full px-3 py-2 border rounded-lg text-sm"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="pt-6 border-t border-gray-100 space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Haber Linki (URL)</label>
                            <div className="flex items-center space-x-0.5 mb-2 p-3 bg-gray-50 rounded border border-gray-200 text-sm text-gray-600 break-all">
                                <span>/{slugify(formData.category || 'kategori')}/</span>
                                <span className="font-bold text-gray-900">{formData.slug}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    checked={manualSlug}
                                    onChange={(e) => {
                                        setManualSlug(e.target.checked);
                                        if (!e.target.checked) setFormData(prev => ({ ...prev, slug: slugify(prev.title) }));
                                    }}
                                    className="w-4 h-4 text-primary rounded"
                                />
                                <span className="text-sm text-gray-700">Manuel Link</span>
                                {manualSlug && (
                                    <input
                                        type="text"
                                        value={formData.slug}
                                        onChange={(e) => setFormData({ ...formData, slug: slugify(e.target.value) })}
                                        className="flex-1 ml-4 px-3 py-1 border rounded text-sm font-mono"
                                    />
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg text-sm capitalize"
                                >
                                    {categories.map(cat => <option key={cat.slug} value={cat.slug}>{cat.name}</option>)}
                                </select>
                            </div>
                            <div className="flex items-center space-x-6">
                                <label className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={formData.is_published}
                                        onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
                                        className="w-5 h-5 text-green-600 rounded"
                                    />
                                    <span className="text-sm font-medium">Yayınla</span>
                                </label>
                                <label className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={formData.is_sticky}
                                        onChange={(e) => setFormData({ ...formData, is_sticky: e.target.checked })}
                                        className="w-5 h-5 text-blue-600 rounded"
                                    />
                                    <span className="text-sm font-medium">Manşet</span>
                                </label>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <label className="block text-sm font-medium text-gray-700">Medya (Görsel/Video)</label>
                            <div className="flex items-start space-x-4">
                                <div className="w-32 h-20 bg-gray-100 rounded border flex items-center justify-center overflow-hidden shrink-0">
                                    {formData.image_url ? (
                                        <img src={getOptimizedImageUrl(formData.image_url)} className="w-full h-full object-cover" />
                                    ) : (
                                        <ImageIcon className="text-gray-400" />
                                    )}
                                </div>
                                <div className="flex-1 space-y-2">
                                    <div className="flex items-center space-x-2">
                                        <label className="px-4 py-1 bg-gray-100 border rounded cursor-pointer text-sm hover:bg-gray-200">
                                            Yükle
                                            <input type="file" className="hidden" onChange={async (e) => {
                                                if (e.target.files?.[0]) {
                                                    setUploading(true);
                                                    try {
                                                        const url = await adminService.uploadImage(e.target.files[0]);
                                                        setFormData(prev => ({ ...prev, image_url: url }));
                                                    } catch (err) { alert(err.message); }
                                                    finally { setUploading(false); }
                                                }
                                            }} />
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Görsel URL"
                                            value={formData.image_url || ''}
                                            onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                                            className="flex-1 px-3 py-1 border rounded text-xs"
                                        />
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="YouTube Video URL"
                                        value={formData.video_url || ''}
                                        onChange={(e) => setFormData({ ...formData, video_url: e.target.value })}
                                        className="w-full px-3 py-1 border rounded text-sm"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-gray-100">
                            <TagSelector selectedTagIds={selectedTagIds} onChange={setSelectedTagIds} />
                        </div>

                        <div className="pt-4 border-t border-gray-100">
                            <h3 className="font-semibold text-gray-800 text-sm mb-4">📱 Sosyal Medya Taslakları</h3>
                            <SocialDrafts socialPosts={formData.social_posts} />
                        </div>
                    </div>
                </div>

                <div className="bg-gray-50 px-6 py-4 flex justify-end space-x-3 border-t">
                    <button type="button" onClick={() => navigate('/admin/news')} className="px-6 py-2 bg-white border rounded-lg text-sm font-medium">İptal</button>
                    <button type="submit" disabled={saving} className="px-6 py-2 bg-black text-white rounded-lg flex items-center space-x-2 text-sm font-medium">
                        <Save size={16} />
                        <span>{saving ? 'Kaydediliyor...' : 'Kaydet'}</span>
                    </button>
                </div>
            </form>
        </div>
    );
};

export default NewsEditPage;
