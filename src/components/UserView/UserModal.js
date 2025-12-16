import React from 'react';
import { Modal, Form, Input, Button } from 'antd';

const UserModal = ({ open, onCancel, onOk }) => {
  const [form] = Form.useForm();

  const handleSubmit = () => {
    form.validateFields().then(values => {
      console.log('添加用户表单数据:', values);
      onOk(values);
      form.resetFields();
    });
  };

  return (
    <Modal
      title="添加新用户"
      open={open} 
      onCancel={onCancel}
      footer={[
        <Button key="cancel" onClick={onCancel}>
          取 消
        </Button>,
        <Button key="submit" type="primary" onClick={handleSubmit}>
          确 定
        </Button>
      ]}
      width={500}
    >
      <Form
        form={form}
        layout="vertical"
      >
        <Form.Item
          name="name"
          label="用户名"
          rules={[{ required: true, message: '请输入用户名' }]}
        >
          <Input placeholder="请输入用户名" autoComplete="off" />
        </Form.Item>

        <Form.Item
          name="password"
          label="密码"
          rules={[{ required: true, message: '请输入密码' }]}
        >
          <Input.Password placeholder="请输入密码" autoComplete="off" />
        </Form.Item>

        <Form.Item
          name="confirmpassword"
          label="确认密码"
          dependencies={['password']}
          rules={[
            { required: true, message: '请确认密码' },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('password') === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error('两次输入的密码不一致'));
              },
            }),
          ]}
        >
          <Input.Password placeholder="请确认密码" autoComplete="off" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UserModal;