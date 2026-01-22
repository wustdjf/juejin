import client from './client';
import { AuthResponse } from '../types';

export const authApi = {
  register: (email: string, username: string, password: string) =>
    client.post<AuthResponse>('/auth/register', { email, username, password }),

  login: (email: string, password: string) =>
    client.post<AuthResponse>('/auth/login', { email, password }),

  refresh: (refreshToken: string) =>
    client.post<{ accessToken: string }>('/auth/refresh', { refreshToken }),

  logout: () => client.post('/auth/logout'),
};
