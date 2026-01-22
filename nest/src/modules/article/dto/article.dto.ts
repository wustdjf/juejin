import { IsString, IsNotEmpty, MinLength } from 'class-validator';

export class CreateArticleDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  title!: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  content!: string;

  @IsString()
  cover?: string;
}

export class UpdateArticleDto {
  @IsString()
  title?: string;

  @IsString()
  content?: string;

  @IsString()
  cover?: string;
}
