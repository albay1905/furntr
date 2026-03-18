import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TagsService {
    constructor(private prisma: PrismaService) { }

    async findAll() {
        return this.prisma.tag.findMany({ orderBy: { name: 'asc' } });
    }

    async create(data: any) {
        return this.prisma.tag.create({ data });
    }

    async findBySlug(slug: string) {
        const tag = await this.prisma.tag.findUnique({
            where: { slug }
        });

        if (!tag) return null;

        const news = await this.prisma.news.findMany({
            where: {
                NewsTags: {
                    some: {
                        tag_id: tag.id
                    }
                }
            },
            include: { Category: true },
            orderBy: { published_at: 'desc' },
            take: 24
        });

        return { ...tag, news };
    }

    async remove(id: number) {
        return this.prisma.tag.delete({ where: { id } });
    }
}
