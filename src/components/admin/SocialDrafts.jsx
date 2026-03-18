import React, { useState } from 'react';
import { Twitter, Instagram, Facebook, Copy, Share2, Check, ExternalLink } from 'lucide-react';

const SocialDrafts = ({ socialPosts }) => {
    const [copied, setCopied] = useState(null);

    if (!socialPosts) return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center text-gray-500">
            <p>Bu içerik için henüz sosyal medya taslağı oluşturulmamış.</p>
            <p className="text-xs mt-2 text-gray-400">Haber yapay zeka ile özgünleştirildiğinde bu alan otomatik dolacaktır.</p>
        </div>
    );

    const handleCopy = (text, platform) => {
        navigator.clipboard.writeText(text);
        setCopied(platform);
        setTimeout(() => setCopied(null), 2000);
    };

    const handleShare = (text, platform) => {
        let url = '';
        const encodedText = encodeURIComponent(text);
        
        switch (platform) {
            case 'x':
                url = `https://twitter.com/intent/tweet?text=${encodedText}`;
                break;
            case 'facebook':
                url = `https://www.facebook.com/sharer/sharer.php?u=${window.location.origin}`; // FB share works better with URL
                break;
            default:
                return;
        }
        
        if (url) window.open(url, '_blank');
    };

    const platforms = [
        {
            id: 'x',
            name: 'X (Twitter)',
            icon: <Twitter size={20} className="text-[#1DA1F2]" />,
            content: socialPosts.x || '',
            bgColor: 'bg-blue-50',
            borderColor: 'border-blue-100',
            shareable: true
        },
        {
            id: 'instagram',
            name: 'Instagram',
            icon: <Instagram size={20} className="text-[#E4405F]" />,
            content: socialPosts.instagram || '',
            bgColor: 'bg-pink-50',
            borderColor: 'border-pink-100',
            shareable: false // IG doesn't support direct text sharing via intent
        },
        {
            id: 'facebook',
            name: 'Facebook',
            icon: <Facebook size={20} className="text-[#1877F2]" />,
            content: socialPosts.facebook || '',
            bgColor: 'bg-indigo-50',
            borderColor: 'border-indigo-100',
            shareable: true
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {platforms.map((platform) => (
                <div 
                    key={platform.id} 
                    className={`flex flex-col h-full rounded-2xl border ${platform.borderColor} bg-white overflow-hidden shadow-sm transition-shadow hover:shadow-md`}
                >
                    <div className={`px-4 py-3 flex items-center justify-between ${platform.bgColor} border-b ${platform.borderColor}`}>
                        <div className="flex items-center gap-2 font-semibold text-gray-800">
                            {platform.icon}
                            {platform.name}
                        </div>
                        <div className="flex gap-1">
                            <button
                                onClick={() => handleCopy(platform.content, platform.id)}
                                title="Kopyala"
                                className="p-1.5 rounded-lg hover:bg-white text-gray-500 transition-colors"
                            >
                                {copied === platform.id ? <Check size={18} className="text-green-600" /> : <Copy size={18} />}
                            </button>
                            {platform.shareable && (
                                <button
                                    onClick={() => handleShare(platform.content, platform.id)}
                                    title="Doğrudan Paylaş"
                                    className="p-1.5 rounded-lg hover:bg-white text-gray-500 transition-colors hidden md:block"
                                >
                                    <ExternalLink size={18} />
                                </button>
                            )}
                        </div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                        <textarea
                            className="flex-1 w-full bg-transparent border-0 resize-none focus:ring-0 text-sm text-gray-600 leading-relaxed font-sans scrollbar-hide"
                            rows={8}
                            defaultValue={platform.content}
                            placeholder={`${platform.name} için bir şeyler yaz...`}
                        />
                    </div>
                    {platform.id === 'instagram' && (
                        <div className="px-4 py-2 bg-gray-50 text-[10px] text-gray-400 italic">
                            * Instagram doğrudan metin paylaşımını desteklemez. Lütfen metni kopyalayıp uygulamada paylaşın.
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default SocialDrafts;
