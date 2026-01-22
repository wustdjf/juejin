export interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  bio?: string;
  createdAt: Date;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  cover?: string;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  createdAt: Date;
  updatedAt: Date;
  author: User;
  authorId: string;
}

export interface Comment {
  id: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  author: User;
  authorId: string;
  articleId: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}
