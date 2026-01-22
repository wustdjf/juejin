import client from './client';

export const likeApi = {
  toggleLike: (articleId: string) =>
    client.post<{ liked: boolean }>(`/likes/article/${articleId}`),

  checkLike: (articleId: string) =>
    client.get<{ liked: boolean }>(`/likes/article/${articleId}/check`),

  getLikeCount: (articleId: string) =>
    client.get<{ count: number }>(`/likes/article/${articleId}/count`),
};
