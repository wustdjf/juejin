import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Like } from './entities/like.entity';

@Injectable()
export class LikeService {
  constructor(
    @InjectRepository(Like)
    private likeRepository: Repository<Like>,
  ) {}

  async toggleLike(articleId: string, userId: string): Promise<{ liked: boolean }> {
    const existingLike = await this.likeRepository.findOne({
      where: { articleId, userId },
    });

    if (existingLike) {
      await this.likeRepository.remove(existingLike);
      return { liked: false };
    }

    try {
      await this.likeRepository.save({
        articleId,
        userId,
      });
      return { liked: true };
    } catch (error) {
      throw new BadRequestException('Failed to like article');
    }
  }

  async isLiked(articleId: string, userId: string): Promise<boolean> {
    const like = await this.likeRepository.findOne({
      where: { articleId, userId },
    });
    return !!like;
  }

  async getLikeCount(articleId: string): Promise<number> {
    return this.likeRepository.count({ where: { articleId } });
  }
}
