import React from 'react';
import { Modal, Form, Input, Button } from 'antd';

const QuestionModal = ({ open, onCancel, onOk }) => { 
  const [form] = Form.useForm();

  const handleSubmit = () => {
    form.validateFields().then(values => {
      console.log('添加题目表单数据:', values);
      onOk(values);
      form.resetFields();
    });
  };

  return (
    <Modal
      title="添加新题目"
      open={open}  
      onCancel={onCancel}
      width={600}
      footer={[
        <Button key="cancel" onClick={onCancel}>
          取 消
        </Button>,
        <Button key="submit" type="primary" onClick={handleSubmit}>
          确 定
        </Button>
      ]}
    >
      <Form
        form={form}
        layout="vertical"
      >
        <Form.Item
          name="question"
          label="题目"
          rules={[{ required: true, message: '请输入题目' }]}
        >
          <Input placeholder="请输入题目" autoComplete="off" />
        </Form.Item>

        <Form.Item
          name="optiona"
          label="选项A"
          rules={[{ required: true, message: '请输入选项A' }]}
        >
          <Input placeholder="请输入选项A" autoComplete="off" />
        </Form.Item>

        <Form.Item
          name="optionb"
          label="选项B"
          rules={[{ required: true, message: '请输入选项B' }]}
        >
          <Input placeholder="请输入选项B" autoComplete="off" />
        </Form.Item>

        <Form.Item
          name="optionc"
          label="选项C"
          rules={[{ required: true, message: '请输入选项C' }]}
        >
          <Input placeholder="请输入选项C" autoComplete="off" />
        </Form.Item>

        <Form.Item
          name="optiond"
          label="选项D"
          rules={[{ required: true, message: '请输入选项D' }]}
        >
          <Input placeholder="请输入选项D" autoComplete="off" />
        </Form.Item>

        <Form.Item
          name="answer"
          label="答案"
          rules={[{ required: true, message: '请输入答案' }]}
        >
          <Input placeholder="请输入答案（如：A、B、C、D）" autoComplete="off" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default QuestionModal;