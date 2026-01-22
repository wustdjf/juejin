import { Controller, Post, Get, Param, UseGuards, Request } from '@nestjs/common';
import { LikeService } from './like.service';
import { JwtGuard } from '../auth/guards/jwt.guard';

@Controller('likes')
export class LikeController {
  constructor(private likeService: LikeService) {}

  @Post('article/:articleId')
  @UseGuards(JwtGuard)
  async toggleLike(@Param('articleId') articleId: string, @Request() req: any) {
    return this.likeService.toggleLike(articleId, req.user.userId);
  }

  @Get('article/:articleId/check')
  @UseGuards(JwtGuard)
  async checkLike(@Param('articleId') articleId: string, @Request() req: any) {
    const liked = await this.likeService.isLiked(articleId, req.user.userId);
    return { liked };
  }

  @Get('article/:articleId/count')
  async getLikeCount(@Param('articleId') articleId: string) {
    const count = await this.likeService.getLikeCount(articleId);
    return { count };
  }
}
