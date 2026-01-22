import { Layout, Menu, Button, Dropdown, Avatar, Space } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { LogoutOutlined, UserOutlined, EditOutlined } from '@ant-design/icons';
import { useAuthStore } from '../../store/auth';
import './Header.scss';

const { Header } = Layout;

export const AppHeader = () => {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: <Link to="/profile">个人中心</Link>,
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      onClick: handleLogout,
    },
  ];

  return (
    <Header className="app-header">
      <div className="header-container">
        <Link to="/" className="logo">
          稀土掘金
        </Link>

        <div className="header-right">
          {isAuthenticated ? (
            <Space>
              <Button type="primary" icon={<EditOutlined />} onClick={() => navigate('/publish')}>
                发布文章
              </Button>
              <Dropdown menu={{ items: userMenuItems }}>
                <Avatar icon={<UserOutlined />} style={{ cursor: 'pointer' }} />
              </Dropdown>
            </Space>
          ) : (
            <Space>
              <Button type="link" onClick={() => navigate('/login')}>
                登录
              </Button>
              <Button type="primary" onClick={() => navigate('/register')}>
                注册
              </Button>
            </Space>
          )}
        </div>
      </div>
    </Header>
  );
};
