import React from 'react';
import { Layout } from 'antd';
import Sidebar from './Sidebar';

const { Header, Content } = Layout;

const MainLayout = ({ children, title }) => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* 头部 - 与Vue版本完全一致 */}
      <Header style={{ 
        fontSize: '40px', 
        backgroundColor: 'rgb(238, 241, 246)',
        lineHeight: '64px',
        color: '#333',
        paddingLeft: '20px'
      }}>
        Quiz后台管理
      </Header>
      <Layout>
        {/* 侧边栏 */}
        <Sidebar />
        <Layout style={{ padding: '0 24px 24px' }}>
          <Content
            style={{
              padding: 24,
              margin: 0,
              minHeight: 280,
              backgroundColor: '#fff'
            }}
          >
            {children}
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default MainLayout;