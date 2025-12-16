import React, { useState } from 'react';
import { 
  Form, 
  Input, 
  Button, 
  Table, 
  Tag, 
  Popover, 
  Pagination,
  Space,
  message 
} from 'antd';
import { SearchOutlined, PlusOutlined } from '@ant-design/icons';
import UserModal from './UserModal';

const UserView = () => {
  const [form] = Form.useForm();
  const [modalOpen, setModalOpen] = useState(false);
  const [searchParams, setSearchParams] = useState({});

  // 虚拟数据
  const userData = [
    {
      key: '1',
      date: '2016-05-02',
      name: '王小虎',
      address: '上海市普陀区金沙江路 1518 弄'
    },
    {
      key: '2',
      date: '2016-05-04',
      name: '王小虎',
      address: '上海市普陀区金沙江路 1517 弄'
    },
    {
      key: '3',
      date: '2016-05-01',
      name: '王小虎',
      address: '上海市普陀区金沙江路 1519 弄'
    },
    {
      key: '4',
      date: '2016-05-03',
      name: '王小虎',
      address: '上海市普陀区金沙江路 1516 弄'
    }
  ];

  // 处理查询
  const handleSearch = (values) => {
    console.log('查询参数:', values);
    setSearchParams(values);
    message.info('查询功能已触发（模拟）');
  };

  // 处理编辑
  const handleEdit = (index, row) => {
    console.log('编辑用户:', index, row);
    message.info(`编辑用户：${row.name}（功能未实现）`);
  };

  // 处理删除
  const handleDelete = (index, row) => {
    console.log('删除用户:', index, row);
    message.info(`删除用户：${row.name}（功能未实现）`);
  };

  // 处理添加用户按钮点击
  const handleAddNewUser = () => {
    setModalOpen(true); 
  };

  // 处理添加用户表单提交
  const handleAddUserSubmit = (values) => {
    console.log('添加用户:', values);
    message.success('添加用户成功（模拟）');
    setModalOpen(false);
  };

  // 表格列定义
  const columns = [
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date',
      width: 180,
      render: (text) => (
        <Space>
          <span className="anticon" style={{ marginRight: 8 }}>📅</span>
          {text}
        </Space>
      )
    },
    {
      title: '姓名',
      dataIndex: 'name',
      key: 'name',
      width: 180,
      render: (text, record) => (
        <Popover
          content={
            <div>
              <p>姓名: {record.name}</p>
              <p>住址: {record.address}</p>
            </div>
          }
        >
          <Tag color="blue">{text}</Tag>
        </Popover>
      )
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record, index) => (
        <Space size="small">
          <Button 
            type="link" 
            size="small"
            onClick={() => handleEdit(index, record)}
          >
            编辑
          </Button>
          <Button 
            type="link" 
            size="small" 
            danger
            onClick={() => handleDelete(index, record)}
          >
            删除
          </Button>
        </Space>
      )
    }
  ];

  return (
    <div>
      {/* 查询表单 */}
      <Form
        form={form}
        layout="inline"
        onFinish={handleSearch}
        className="demo-form-inline"
        style={{ marginBottom: 24 }}
      >
        <Form.Item
          name="username"
          label="用户名"
        >
          <Input placeholder="请输入用户名" style={{ width: 200 }} />
        </Form.Item>
        
        <Form.Item>
          <Button 
            type="primary" 
            icon={<SearchOutlined />} 
            htmlType="submit"
          >
            查询
          </Button>
        </Form.Item>
        
        <Form.Item>
          <Button 
            type="success" 
            icon={<PlusOutlined />}
            onClick={handleAddNewUser}
          >
            添加用户
          </Button>
        </Form.Item>
      </Form>

      {/* 用户表格 */}
      <Table
        columns={columns}
        dataSource={userData}
        pagination={false}
        style={{ width: '60%' }}
      />

      {/* 分页 */}
      <Pagination
        background
        layout="prev, pager, next"
        total={1000}
        style={{ marginTop: 24 }}
      />

      {/* 添加用户模态框 */}
      <UserModal
        open={modalOpen} 
        onCancel={() => setModalOpen(false)} 
        onOk={handleAddUserSubmit}
      />
    </div>
  );
};

export default UserView;