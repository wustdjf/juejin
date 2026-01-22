import { Upload, Button, message, Spin } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { uploadApi } from '../../api/upload';
import './ImageUpload.scss';

interface ImageUploadProps {
  onUploadSuccess?: (url: string) => void;
  maxSize?: number; // MB
}

export const ImageUpload = ({ onUploadSuccess, maxSize = 5 }: ImageUploadProps) => {
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>('');

  const handleUpload = async (file: File) => {
    try {
      if (maxSize && file.size > maxSize * 1024 * 1024) {
        message.error(`图片大小不能超过 ${maxSize}MB`);
        return false;
      }

      setLoading(true);
      const response = await uploadApi.uploadImage(file);
      const url = response.data.url;
      setImageUrl(url);
      onUploadSuccess?.(url);
      message.success('图片上传成功');
      return false; // 阻止默认上传行为
    } catch (error) {
      message.error('图片上传失败');
      return false;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="image-upload">
      <Spin spinning={loading}>
        <Upload
          maxCount={1}
          beforeUpload={handleUpload}
          accept="image/*"
          showUploadList={false}
        >
          <Button icon={<UploadOutlined />}>上传图片</Button>
        </Upload>
      </Spin>

      {imageUrl && (
        <div className="image-preview">
          <img src={imageUrl} alt="preview" />
          <p className="image-url">{imageUrl}</p>
        </div>
      )}
    </div>
  );
};
