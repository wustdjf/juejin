import { Injectable } from '@nestjs/common';

@Injectable()
export class UploadService {
  getImageUrl(filename: string) {
    const baseUrl = process.env.API_URL || 'http://localhost:3000';
    return {
      url: `${baseUrl}/uploads/${filename}`,
      filename,
    };
  }
}
