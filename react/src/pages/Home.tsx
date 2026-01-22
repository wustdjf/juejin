import { useEffect, useState } from 'react';
import { List, Card, Avatar, Space, Button, Spin, Empty, Pagination } from 'antd';
import { HeartOutlined, MessageOutlined, EyeOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { articleApi } from '../api/article';
import { Article } from '../types';
import './Home.scss';

export const Home = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });

  useEffect(() => {
    fetchArticles(pagination.current);
  }, []);

  const fetchArticles = async (page: number) => {
    try {
      setLoading(true);
      const response = await articleApi.getArticles(page, pagination.pageSize);
      setArticles(response.data.data);
      setPagination((prev) => ({ ...prev, current: page, total: response.data.total }));
    } catch (error) {
      console.error('Failed to fetch articles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page: number) => {
    fetchArticles(page);
  };

  return (
    <div className="home-container">
      <div className="articles-list">
        <Spin spinning={loading}>
          {articles.length === 0 ? (
            <Empty description="暂无文章" />
          ) : (
            <>
              <List
                dataSource={articles}
                renderItem={(article) => (
                  <Card className="article-card" hoverable>
                    <div className="article-wrapper">
                      {article.cover && (
                        <div className="article-cover">
                          <img src={article.cover} alt={article.title} />
                        </div>
                      )}
                      <div className="article-content-wrapper">
                        <Link to={`/article/${article.id}`} className="article-link">
                          <div className="article-header">
                            <h2>{article.title}</h2>
                          </div>
                          <p className="article-excerpt">{article.content.substring(0, 150)}...</p>
                        </Link>

                        <div className="article-footer">
                          <Space>
                            <Avatar src={article.author.avatar} icon="👤" size="small" />
                            <span>{article.author.username}</span>
                          </Space>

                          <Space>
                            <span>
                              <EyeOutlined /> {article.viewCount}
                            </span>
                            <span>
                              <HeartOutlined /> {article.likeCount}
                            </span>
                            <span>
                              <MessageOutlined /> {article.commentCount}
                            </span>
                          </Space>
                        </div>
                      </div>
                    </div>
                  </Card>
                )}
              />

              <div className="pagination-container">
                <Pagination
                  current={pagination.current}
                  pageSize={pagination.pageSize}
                  total={pagination.total}
                  onChange={handlePageChange}
                />
              </div>
            </>
          )}
        </Spin>
      </div>
    </div>
  );
};
