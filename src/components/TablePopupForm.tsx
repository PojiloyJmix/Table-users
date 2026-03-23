import React from 'react';
import { Form, Input, } from 'antd';
import type { DatePickerProps } from 'antd';
import dayjs from 'dayjs';

import TableBtn from './tableBtn';
import TableInput from './TableInput';
import TableDate from './TableDate';

const TableCreatForm = () => {
  const [form] = Form.useForm();

  const onChange: DatePickerProps['onChange'] = (date, dateString) => {
    console.log(date, dateString);
  };

  const onFinish = (values: any) => {
    console.log('Form values:', values);
  };

  return (
    <Form
      form={form}
      name="wrap"
      labelCol={{ flex: '110px' }}
      labelAlign="left"
      labelWrap
      wrapperCol={{ flex: 1 }}
      colon={false}
      style={{ maxWidth: 600 }}
      onFinish={onFinish}
      initialValues={{
        date: dayjs()
      }}
    >
     
      <TableInput
        label="Имя" 
        name="username" 
        rules={[{ 
          required: true,
          message: 'Пожалуйста, введите имя' 
        }]}
      />

      <TableDate
        label="Дата"
        name="date"
        rules={[{ 
          required: true,
          message: 'Пожалуйста, выберите дату' 
        }]}
        onChange={onChange}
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
      
      

    
      <Form.Item label=" ">
        <TableBtn 
          type="primary" 
          htmlType="submit"
          
          >
          Сохранить
        </TableBtn>
      </Form.Item>
    </Form>
  );
};

export default TableCreatForm;