import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card, Button, Space, Avatar, Spin, message, Divider, Form, Input } from 'antd';
import { HeartOutlined, HeartFilled, MessageOutlined } from '@ant-design/icons';
import { articleApi } from '../api/article';
import { commentApi } from '../api/comment';
import { likeApi } from '../api/like';
import { useAuthStore } from '../store/auth';
import { Article, Comment } from '../types';
import './ArticleDetail.scss';

export const ArticleDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(false);
  const [liked, setLiked] = useState(false);
  const [form] = Form.useForm();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (id) {
      fetchArticle(id);
      fetchComments(id);
      if (isAuthenticated) {
        checkLike(id);
      }
    }
  }, [id, isAuthenticated]);

  const fetchArticle = async (articleId: string) => {
    try {
      setLoading(true);
      const response = await articleApi.getArticle(articleId);
      setArticle(response.data);
    } catch (error) {
      message.error('加载文章失败');
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async (articleId: string) => {
    try {
      const response = await commentApi.getComments(articleId);
      setComments(response.data.data);
    } catch (error) {
      console.error('Failed to fetch comments:', error);
    }
  };

  const checkLike = async (articleId: string) => {
    try {
      const response = await likeApi.checkLike(articleId);
      setLiked(response.data.liked);
    } catch (error) {
      console.error('Failed to check like:', error);
    }
  };

  const handleLike = async () => {
    if (!isAuthenticated) {
      message.warning('请先登录');
      return;
    }

    try {
      const response = await likeApi.toggleLike(id!);
      setLiked(response.data.liked);
      if (article) {
        setArticle({
          ...article,
          likeCount: response.data.liked ? article.likeCount + 1 : article.likeCount - 1,
        });
      }
    } catch (error) {
      message.error('操作失败');
    }
  };

  const handleCommentSubmit = async (values: any) => {
    if (!isAuthenticated) {
      message.warning('请先登录');
      return;
    }

    try {
      await commentApi.createComment(id!, values.content);
      form.resetFields();
      fetchComments(id!);
      if (article) {
        setArticle({ ...article, commentCount: article.commentCount + 1 });
      }
      message.success('评论成功');
    } catch (error) {
      message.error('评论失败');
    }
  };

  if (loading) return <Spin />;
  if (!article) return <div>文章不存在</div>;

  return (
    <div className="article-detail-container">
      <Card className="article-card">
        {article.cover && (
          <div className="article-cover">
            <img src={article.cover} alt={article.title} />
          </div>
        )}

        <h1>{article.title}</h1>

        <div className="article-meta">
          <Space>
            <Avatar src={article.author.avatar} icon="👤" />
            <span>{article.author.username}</span>
            <span>{new Date(article.createdAt).toLocaleDateString()}</span>
          </Space>
        </div>

        <Divider />

        <div className="article-content">{article.content}</div>

        <Divider />

        <div className="article-actions">
          <Space>
            <Button
              icon={liked ? <HeartFilled /> : <HeartOutlined />}
              onClick={handleLike}
              type={liked ? 'primary' : 'default'}
            >
              {article.likeCount}
            </Button>
            <Button icon={<MessageOutlined />}>{article.commentCount}</Button>
          </Space>
        </div>
      </Card>

      <Card className="comments-card" title="评论">
        {isAuthenticated && (
          <Form form={form} onFinish={handleCommentSubmit} layout="vertical">
            <Form.Item
              name="content"
              rules={[{ required: true, message: '请输入评论内容' }]}
            >
              <Input.TextArea placeholder="发表评论..." rows={4} />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit">
                发表评论
              </Button>
            </Form.Item>
          </Form>
        )}

        <div className="comments-list">
          {comments.map((comment) => (
            <div key={comment.id} className="comment-item">
              <Space>
                <Avatar src={comment.author.avatar} icon="👤" />
                <div>
                  <div className="comment-author">{comment.author.username}</div>
                  <div className="comment-content">{comment.content}</div>
                  <div className="comment-time">
                    {new Date(comment.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </Space>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
