import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { CommentService } from './comment.service';
import { JwtGuard } from '../auth/guards/jwt.guard';
import { CreateCommentDto, UpdateCommentDto } from './dto/comment.dto';

@Controller('comments')
export class CommentController {
  constructor(private commentService: CommentService) {}

  @Get('article/:articleId')
  async getCommentsByArticle(
    @Param('articleId') articleId: string,
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '10',
  ) {
    return this.commentService.findByArticle(articleId, parseInt(page), parseInt(limit));
  }

  @Post()
  @UseGuards(JwtGuard)
  async createComment(@Body() createCommentDto: CreateCommentDto, @Request() req: any) {
    return this.commentService.create(createCommentDto, req.user.userId);
  }

  @Put(':id')
  @UseGuards(JwtGuard)
  async updateComment(
    @Param('id') id: string,
    @Body() updateCommentDto: UpdateCommentDto,
    @Request() req: any,
  ) {
    return this.commentService.update(id, updateCommentDto, req.user.userId);
  }

  @Delete(':id')
  @UseGuards(JwtGuard)
  async deleteComment(@Param('id') id: string, @Request() req: any) {
    await this.commentService.delete(id, req.user.userId);
    return { message: 'Comment deleted successfully' };
  }
}
