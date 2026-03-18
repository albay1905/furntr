import { PartialType } from '@nestjs/mapped-types';
import { CreateNewsDto } from './create-news.dto';

export class UpdateNewsDto extends PartialType(CreateNewsDto) {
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
