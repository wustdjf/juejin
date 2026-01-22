import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { ArticleService } from './article.service';
import { JwtGuard } from '../auth/guards/jwt.guard';
import { CreateArticleDto, UpdateArticleDto } from './dto/article.dto';

@Controller('articles')
export class ArticleController {
  constructor(private articleService: ArticleService) {}

  @Get()
  async getArticles(@Query('page') page: string = '1', @Query('limit') limit: string = '10') {
    return this.articleService.findAll(parseInt(page), parseInt(limit));
  }

  @Get('author/:authorId')
  async getArticlesByAuthor(
    @Param('authorId') authorId: string,
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '10',
  ) {
    return this.articleService.findByAuthor(authorId, parseInt(page), parseInt(limit));
  }

  @Get(':id')
  async getArticle(@Param('id') id: string) {
    return this.articleService.findById(id);
  }

  @Post()
  @UseGuards(JwtGuard)
  async createArticle(@Body() createArticleDto: CreateArticleDto, @Request() req: any) {
    return this.articleService.create(createArticleDto, req.user.userId);
  }

  @Put(':id')
  @UseGuards(JwtGuard)
  async updateArticle(
    @Param('id') id: string,
    @Body() updateArticleDto: UpdateArticleDto,
    @Request() req: any,
  ) {
    return this.articleService.update(id, updateArticleDto, req.user.userId);
  }

  @Delete(':id')
  @UseGuards(JwtGuard)
  async deleteArticle(@Param('id') id: string, @Request() req: any) {
    await this.articleService.delete(id, req.user.userId);
    return { message: 'Article deleted successfully' };
  }
}
