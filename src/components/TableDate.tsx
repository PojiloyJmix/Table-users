import React from 'react';
import { Form, DatePicker } from 'antd';
import type { DatePickerProps } from 'antd';

interface TableDatePickerProps {
  label: string;
  name: string;
  rules?: any[];
  placeholder?: string;
  format?: string;
  onChange?: DatePickerProps['onChange'];
}

const TableDatePicker: React.FC<TableDatePickerProps> = ({ 
  label, 
  name, 
  rules, 
  placeholder,
  format = 'YYYY-MM-DD',
  onChange 
}) => {
  return (
    <Form.Item
      label={label}
      name={name}
      rules={rules}
    >
      <DatePicker 
        onChange={onChange}
        style={{ width: '100%' }}
        format={format}
        placeholder={placeholder || `Выберите ${label.toLowerCase()}`}
      />
    </Form.Item>
  );
};

export default TableDatePicker;