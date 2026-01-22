import { Form, Input, Button, Card, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { articleApi } from '../api/article';
import { useAuthStore } from '../store/auth';
import { ImageUpload } from '../components/ImageUpload/ImageUpload';
import './Publish.scss';

export const Publish = () => {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [coverUrl, setCoverUrl] = useState<string>('');

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const onFinish = async (values: any) => {
    try {
      setLoading(true);
      await articleApi.createArticle(values.title, values.content, coverUrl || values.cover);
      message.success('文章发布成功');
      navigate('/');
    } catch (error: any) {
      message.error(error.response?.data?.message || '发布失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="publish-container">
      <Card className="publish-card" title="发布文章">
        <Form form={form} onFinish={onFinish} layout="vertical">
          <Form.Item
            label="标题"
            name="title"
            rules={[
              { required: true, message: '请输入标题' },
              { min: 5, message: '标题至少5个字符' },
            ]}
          >
            <Input placeholder="请输入文章标题" />
          </Form.Item>

          <Form.Item
            label="内容"
            name="content"
            rules={[
              { required: true, message: '请输入内容' },
              { min: 10, message: '内容至少10个字符' },
            ]}
          >
            <Input.TextArea placeholder="请输入文章内容" rows={10} />
          </Form.Item>

          <Form.Item label="封面图片">
            <ImageUpload onUploadSuccess={setCoverUrl} />
          </Form.Item>

          <Form.Item label="或输入图片链接" name="cover">
            <Input placeholder="请输入封面图片URL" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              发布
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};
