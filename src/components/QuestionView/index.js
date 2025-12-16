import React, { useState } from 'react';
import { 
  Form, 
  Input, 
  Button, 
  Table, 
  Pagination,
  Space,
  message 
} from 'antd';
import { SearchOutlined, PlusOutlined } from '@ant-design/icons';
import QuestionModal from './QuestionModal';

const QuestionView = () => {
  const [form] = Form.useForm();
  const [modalOpen, setModalOpen] = useState(false); 

  // 虚拟题目数据 
  const questionData = [
    {
      key: '1',
      id: '1',
      question: '日本最好的观景台在哪里',
      options: '天空树，阿倍野，天空之境，京都塔',
      answer: '阿倍野'
    },
    {
      key: '2',
      id: '2',
      question: '日本最好的观景台在哪里',
      options: '天空树，阿倍野，天空之境，京都塔',
      answer: '阿倍野'
    },
    {
      key: '3',
      id: '3',
      question: '日本最好的观景台在哪里',
      options: '天空树，阿倍野，天空之境，京都塔',
      answer: '阿倍野'
    },
    {
      key: '4',
      id: '4',
      question: '日本最好的观景台在哪里',
      options: '天空树，阿倍野，天空之境，京都塔',
      answer: '阿倍野'
    }
  ];

  // 处理查询
  const handleSearch = (values) => {
    console.log('查询题目:', values);
    message.info('查询功能已触发（模拟）');
  };

  // 处理编辑
  const handleEdit = (index, row) => {
    console.log('编辑题目:', index, row);
    message.info(`编辑题目：${row.question}（功能未实现）`);
  };

  // 处理删除
  const handleDelete = (index, row) => {
    console.log('删除题目:', index, row);
    message.info(`删除题目：${row.question}（功能未实现）`);
  };

  // 处理添加题目按钮点击
  const handleAddNewQuestion = () => {
    setModalOpen(true); 
  };

  // 处理添加题目表单提交
  const handleAddQuestionSubmit = (values) => {
    console.log('添加题目:', values);
    message.success('添加题目成功（模拟）');
    setModalOpen(false);
  };

  // 表格列定义
  const columns = [
    {
      title: '序号',
      dataIndex: 'id',
      key: 'id',
      width: 50,
      render: (text) => (
        <span style={{ marginLeft: 10 }}>{text}</span>
      )
    },
    {
      title: '题目',
      dataIndex: 'question',
      key: 'question',
      width: 200,
      render: (text) => (
        <div className="name-wrapper">
          <span style={{ marginLeft: 10 }}>{text}</span>
        </div>
      )
    },
    {
      title: '选项',
      dataIndex: 'options',
      key: 'options',
      width: 260,
      render: (text) => (
        <span style={{ marginLeft: 10 }}>{text}</span>
      )
    },
    {
      title: '答案',
      dataIndex: 'answer',
      key: 'answer',
      width: 150,
      render: (text) => (
        <span style={{ marginLeft: 10 }}>{text}</span>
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
          name="keyword"
          label="题目"
        >
          <Input placeholder="请输入题目关键词" style={{ width: 200 }} />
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
            onClick={handleAddNewQuestion}
          >
            添加题目
          </Button>
        </Form.Item>
      </Form>

      {/* 题目表格 */}
      <Table
        columns={columns}
        dataSource={questionData}
        pagination={false}
        style={{ width: '80%' }}
      />

      {/* 分页 - 与Vue版本一致 */}
      <Pagination
        background
        layout="prev, pager, next"
        total={1000}
        style={{ marginTop: 24 }}
      />

      {/* 添加题目模态框 */}
      <QuestionModal
        open={modalOpen} 
        onCancel={() => setModalOpen(false)} 
        onOk={handleAddQuestionSubmit}
      />
    </div>
  );
};

export default QuestionView;