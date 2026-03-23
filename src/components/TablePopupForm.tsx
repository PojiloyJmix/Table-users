import React from 'react';
import { Form, Input, DatePicker, InputNumber, Button } from 'antd';
import dayjs from 'dayjs';
import TableInput from './TableInput';
import TableDate from './TableDate';

const TableCreatForm = ({ onAdd }) => {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    onAdd(values); // отправляем данные в App
    form.resetFields();
  };

  return (
    <Form
      form={form}
      name="wrap"
      labelCol={{ flex: '110px' }}
      labelAlign="left"
      wrapperCol={{ flex: 1 }}
      colon={false}
      style={{ maxWidth: 600 }}
      onFinish={onFinish}
      initialValues={{ date: dayjs() }}
    >
      <TableInput
        label="Имя"
        name="username"
        rules={[{ required: true, message: 'Пожалуйста, введите имя' }]}
      />

      <TableDate
        label="Дата"
        name="date"
        rules={[{ required: true, message: 'Пожалуйста, выберите дату' }]}
        placeholder="Выберите дату"
      />

      <TableInput
        label="Число"
        name="number"
        type="number"
        rules={[
          { required: true, message: 'Пожалуйста, введите число' },
          { type: 'number', min: 0, message: 'Число должно быть положительным' }
        ]}
      />

      <Form.Item>
        <Button type="primary" htmlType="submit">Сохранить</Button>
      </Form.Item>
    </Form>
  );
};

export default TableCreatForm;