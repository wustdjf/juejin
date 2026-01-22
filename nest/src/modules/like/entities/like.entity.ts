import { Entity, PrimaryGeneratedColumn, ManyToOne, CreateDateColumn, Unique, Column } from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { Article } from '../../article/entities/article.entity';

@Entity('likes')
@Unique(['userId', 'articleId'])
export class Like {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @ManyToOne(() => User, (user) => user.likes, { onDelete: 'CASCADE' })
  user?: User;

  @Column()
  userId!: string;

  @ManyToOne(() => Article, (article) => article.likes, { onDelete: 'CASCADE' })
  article?: Article;

  @Column()
  articleId!: string;
}
