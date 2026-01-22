import client from './client';
import { Article } from '../types';

export const articleApi = {
  getArticles: (page: number = 1, limit: number = 10) =>
    client.get<{ data: Article[]; total: number; pages: number }>('/articles', {
      params: { page, limit },
    }),

  getArticle: (id: string) => client.get<Article>(`/articles/${id}`),

  getArticlesByAuthor: (authorId: string, page: number = 1, limit: number = 10) =>
    client.get<{ data: Article[]; total: number; pages: number }>(`/articles/author/${authorId}`, {
      params: { page, limit },
    }),

  createArticle: (title: string, content: string, cover?: string) =>
    client.post<Article>('/articles', { title, content, cover }),

  updateArticle: (id: string, title?: string, content?: string, cover?: string) =>
    client.put<Article>(`/articles/${id}`, { title, content, cover }),

  deleteArticle: (id: string) => client.delete(`/articles/${id}`),
};
