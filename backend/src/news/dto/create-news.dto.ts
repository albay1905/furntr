export class CreateNewsDto {
    title: string;
    slug?: string;
    summary?: string;
    content?: string;
    image_url?: string;
    category?: string;
    category_id?: number;
    original_url?: string;
    source?: string;
    author?: string;
    author_id?: string;
    published_at?: string | Date; // Date is handled by Prisma
    is_active?: boolean;
    views?: number;
    is_slider?: boolean;
    seo_title?: string;
    seo_description?: string;
    seo_keywords?: string;
    title_en?: string;
    summary_en?: string;
    content_en?: string;
    seo_title_en?: string;
    seo_description_en?: string;
    seo_keywords_en?: string;
    social_posts?: any;
}
