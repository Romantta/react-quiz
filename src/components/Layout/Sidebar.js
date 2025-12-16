import React from 'react';
import { Layout, Menu } from 'antd';
import { 
  UserOutlined, 
} from '@ant-design/icons';
import { Link, useLocation } from 'react-router-dom';

const { Sider } = Layout;

const Sidebar = () => {
  const location = useLocation();
  
  // 根据当前路径高亮对应菜单项
  const getSelectedKey = () => {
    if (location.pathname === '/question') return '2';
    return '1'; // 默认用户管理
  };
  
  return (
    <Sider 
      width={200} 
      style={{ 
        backgroundColor: '#eef1f6'
      }}
    >
      <Menu
        mode="inline"
        defaultSelectedKeys={[getSelectedKey()]}
        defaultOpenKeys={['sub1']}
        style={{ 
          height: '100%', 
          borderRight: 0,
          backgroundColor: '#eef1f6'
        }}
      >
        <Menu.SubMenu 
          key="sub1" 
          icon={<UserOutlined />} 
          title="管理选项"
          style={{ textAlign: 'center' }}
        >
          <Menu.Item key="1">
            <Link to="/user" className="no-underline">
              用户管理
            </Link>
          </Menu.Item>
          <Menu.Item key="2">
            <Link to="/question" className="no-underline">
              题目管理
            </Link>
          </Menu.Item>
        </Menu.SubMenu>
      </Menu>
    </Sider>
  );
};

export default Sidebar;