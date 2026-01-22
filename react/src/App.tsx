import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from 'antd';
import { useAuthStore } from './store/auth';
import { AppHeader } from './components/Layout/Header';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { ArticleDetail } from './pages/ArticleDetail';
import { Publish } from './pages/Publish';
import './App.scss';

const { Content, Footer } = Layout;

function App() {
  const loadFromStorage = useAuthStore((state) => state.loadFromStorage);

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  return (
    <Router>
      <Layout className="app-layout">
        <AppHeader />
        <Content className="app-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/article/:id" element={<ArticleDetail />} />
            <Route path="/publish" element={<Publish />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Content>
        <Footer className="app-footer">
          <div className="footer-content">
            <p>&copy; 2024 稀土掘金. All rights reserved.</p>
          </div>
        </Footer>
      </Layout>
    </Router>
  );
}

export default App;
