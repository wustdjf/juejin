import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Article } from './entities/article.entity';
import { CreateArticleDto, UpdateArticleDto } from './dto/article.dto';

@Injectable()
export class ArticleService {
  constructor(
    @InjectRepository(Article)
    private articleRepository: Repository<Article>,
  ) {}

  async create(createArticleDto: CreateArticleDto, userId: string): Promise<Article> {
    const article = this.articleRepository.create({
      ...createArticleDto,
      authorId: userId,
    });
    return this.articleRepository.save(article);
  }

  async findAll(page: number = 1, limit: number = 10) {
    const [articles, total] = await this.articleRepository.findAndCount({
      relations: ['author'],
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return {
      data: articles,
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
    };
  }

  async findById(id: string): Promise<Article> {
    const article = await this.articleRepository.findOne({
      where: { id },
      relations: ['author', 'comments', 'likes'],
    });

    if (!article) {
      throw new NotFoundException('Article not found');
    }

    article.viewCount += 1;
    await this.articleRepository.save(article);

    return article;
  }

  async findByAuthor(authorId: string, page: number = 1, limit: number = 10) {
    const [articles, total] = await this.articleRepository.findAndCount({
      where: { authorId },
      relations: ['author'],
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return {
      data: articles,
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
    };
  }

  async update(id: string, updateArticleDto: UpdateArticleDto, userId: string): Promise<Article> {
    const article = await this.findById(id);

    if (article.authorId !== userId) {
      throw new ForbiddenException('You can only update your own articles');
    }

    Object.assign(article, updateArticleDto);
    return this.articleRepository.save(article);
  }

  async delete(id: string, userId: string): Promise<void> {
    const article = await this.findById(id);

    if (article.authorId !== userId) {
      throw new ForbiddenException('You can only delete your own articles');
    }

    await this.articleRepository.remove(article);
  }
}
