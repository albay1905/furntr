import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Users, Target, Award } from 'lucide-react';
import SEO from '../components/SEO';
import { adminService } from '../services/adminService';

const AboutPage = () => {
    const { t, i18n } = useTranslation();
    const isEn = i18n.language === 'en';
    const [loading, setLoading] = useState(true);
    const [pageData, setPageData] = useState(null);
    const [extracted, setExtracted] = useState({
        heroTitle: 'HakkÄ±mÄ±zda',
        heroText: "Furntr, 2025 yÄ±lÄ±nda kurulmuÅŸ, tarafsÄ±z ve doÄŸru habercilik ilkesiyle yayÄ±n yapan TÃ¼rkiye'nin yeni nesil haber platformudur.",
        mission: 'OkuyucularÄ±mÄ±za en gÃ¼ncel haberleri, en hÄ±zlÄ± ve en doÄŸru ÅŸekilde, tarafsÄ±zlÄ±k ilkesinden Ã¶dÃ¼n vermeden ulaÅŸtÄ±rmak.',
        vision: "Dijital habercilikte gÃ¼venilirliÄŸin ve kalitenin adresi olarak, TÃ¼rkiye'nin en Ã§ok takip edilen haber kaynaÄŸÄ± olmak.",
        values: 'DoÄŸruluk, tarafsÄ±zlÄ±k, insan haklarÄ±na saygÄ± ve basÄ±n meslek ilkelerine baÄŸlÄ±lÄ±k temel deÄŸerlerimizdir.',
        team: [
            { name: "Ahmet YÄ±lmaz", role: "Genel YayÄ±n YÃ¶netmeni" },
            { name: "AyÅŸe Demir", role: "YazÄ± Ä°ÅŸleri MÃ¼dÃ¼rÃ¼" },
            { name: "Mehmet Kaya", role: "Teknoloji EditÃ¶rÃ¼" },
            { name: "Zeynep Ã‡elik", role: "Ekonomi EditÃ¶rÃ¼" }
        ],
        corporateIdentity: {
            title: 'Kurumsal Kimlik',
            description: 'Logomuz, renklerimiz ve diÄŸer kurumsal kimlik Ã¶ÄŸelerimize aÅŸaÄŸÄ±daki baÄŸlantÄ±dan ulaÅŸabilirsiniz.',
            buttonText: 'Kurumsal Kimlik DosyasÄ±nÄ± GÃ¶rÃ¼ntÃ¼le',
            fileUrl: '/kurumsal-kimlik.html'
        }
    });

    useEffect(() => {
        const fetchPage = async () => {
            try {
                const data = await adminService.getPageBySlug('hakkimizda');
                if (data && data.is_active) {
                    setPageData(data);

                    const contentToParse = (isEn && data.content_en) ? data.content_en : data.content;

                    if (contentToParse) {
                        const heroTitleMatch = contentToParse.match(/<!-- ABOUT_HERO_START -->[\s\S]*?<h1[^>]*>(.*?)<\/h1>/);
                        const heroTextMatch = contentToParse.match(/<!-- ABOUT_HERO_START -->[\s\S]*?<p[^>]*text-xl[^>]*>([\s\S]*?)<\/p>/);

                        const missionMatch = contentToParse.match(/Misyonumuz<\/h3>[\s\S]*?<p[^>]*>(.*?)<\/p>/) || contentToParse.match(/Mission<\/h3>[\s\S]*?<p[^>]*>(.*?)<\/p>/);
                        const visionMatch = contentToParse.match(/Vizyonumuz<\/h3>[\s\S]*?<p[^>]*>(.*?)<\/p>/) || contentToParse.match(/Vision<\/h3>[\s\S]*?<p[^>]*>(.*?)<\/p>/);
                        const valuesMatch = contentToParse.match(/DeÄŸerlerimiz<\/h3>[\s\S]*?<p[^>]*>(.*?)<\/p>/) || contentToParse.match(/Values<\/h3>[\s\S]*?<p[^>]*>(.*?)<\/p>/);

                        // Parse Team Members
                        const teamMembers = [];
                        const teamRegex = /<h4[^>]*>(.*?)<\/h4>[\s\S]*?<p[^>]*text-primary[^>]*>(.*?)<\/p>/g;
                        let match;
                        const teamBlock = contentToParse.match(/<!-- ABOUT_TEAM_START -->([\s\S]*?)<!-- ABOUT_TEAM_END -->/);

                        if (teamBlock) {
                            while ((match = teamRegex.exec(teamBlock[1])) !== null) {
                                teamMembers.push({
                                    name: match[1],
                                    role: match[2]
                                });
                            }
                        }

                        setExtracted({
                            heroTitle: heroTitleMatch ? heroTitleMatch[1] : (isEn ? 'About Us' : 'HakkÄ±mÄ±zda'),
                            heroText: heroTextMatch ? heroTextMatch[1].trim() : extracted.heroText,
                            mission: missionMatch ? (missionMatch[1] || missionMatch[2]) : extracted.mission,
                            vision: visionMatch ? (visionMatch[1] || visionMatch[2]) : extracted.vision,
                            values: valuesMatch ? (valuesMatch[1] || valuesMatch[2]) : extracted.values,
                            team: teamMembers.length > 0 ? teamMembers : extracted.team,
                            corporateIdentity: {
                                title: contentToParse.match(/<!-- ABOUT_CI_START -->[\s\S]*?<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1]?.trim() || (isEn ? 'Corporate Identity' : 'Kurumsal Kimlik'),
                                description: contentToParse.match(/<!-- ABOUT_CI_START -->[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/)?.[1]?.trim() || extracted.corporateIdentity.description,
                                buttonText: contentToParse.match(/<!-- ABOUT_CI_START -->[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/)?.[1].replace(/<[^>]+>/g, '').trim() || extracted.corporateIdentity.buttonText,
                                fileUrl: contentToParse.match(/<!-- ABOUT_CI_START -->[\s\S]*?<a[^>]*href="(.*?)"/)?.[1] || '/kurumsal-kimlik.html'
                            }
                        });
                    }
                }
            } catch (error) {
                console.error('Error fetching about page:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchPage();
    }, [isEn]);

    // Initial loading state or fallback to default static content if load fails but no data
    // actually we initialize state with defaults so we can just render using `extracted`

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4 py-12">
                <SEO
                    title={(isEn && pageData?.meta_title_en) ? pageData.meta_title_en : (pageData?.meta_title || t('about_us'))}
                    description={(isEn && pageData?.meta_description_en) ? pageData.meta_description_en : (pageData?.meta_description || "Furntr hakkÄ±nda bilgi alÄ±n.")}
                    url="/hakkimizda"
                />

                {/* Hero Section */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">{extracted.heroTitle}</h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        {extracted.heroText}
                    </p>
                </div>

                {/* Mission & Vision */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                            <Target size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-4">{isEn ? 'Our Mission' : 'Misyonumuz'}</h3>
                        <p className="text-gray-600">
                            {extracted.mission}
                        </p>
                    </div>
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                            <Users size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-4">{isEn ? 'Our Vision' : 'Vizyonumuz'}</h3>
                        <p className="text-gray-600">
                            {extracted.vision}
                        </p>
                    </div>
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                            <Award size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-4">{isEn ? 'Our Values' : 'DeÄŸerlerimiz'}</h3>
                        <p className="text-gray-600">
                            {extracted.values}
                        </p>
                    </div>
                </div>

                {/* Team Section */}
                <div className="mb-16">
                    <h2 className="text-3xl font-bold text-center mb-12">{isEn ? 'Leadership Team' : 'YÃ¶netim Ekibimiz'}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {extracted.team.map((member, index) => (
                            <div key={index} className="text-center">
                                <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 overflow-hidden">
                                    <img
                                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=random`}
                                        alt={member.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h4 className="text-lg font-bold text-gray-900">{member.name}</h4>
                                <p className="text-primary font-medium">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Corporate Identity Section */}
                <div className="text-center border-t border-gray-200 pt-12">
                    <h2 className="text-2xl font-bold mb-6">{extracted.corporateIdentity.title}</h2>
                    <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                        {extracted.corporateIdentity.description}
                    </p>
                    <a
                        href={extracted.corporateIdentity.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-6 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-primary transition-colors"
                    >
                        <Award size={20} className="mr-2" />
                        {extracted.corporateIdentity.buttonText}
                    </a>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
