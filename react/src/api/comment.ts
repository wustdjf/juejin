import client from './client';
import { Comment } from '../types';

export const commentApi = {
  getComments: (articleId: string, page: number = 1, limit: number = 10) =>
    client.get<{ data: Comment[]; total: number; pages: number }>(
      `/comments/article/${articleId}`,
      { params: { page, limit } },
    ),

  createComment: (articleId: string, content: string) =>
    client.post<Comment>('/comments', { articleId, content }),

  updateComment: (id: string, content: string) =>
    client.put<Comment>(`/comments/${id}`, { content }),

  deleteComment: (id: string) => client.delete(`/comments/${id}`),
};
