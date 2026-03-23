import React from 'react';

import { 
    Form,
    Input,
    InputNumber,
} from 'antd';



interface TableInputProps {
  label: string;
  name: string;
  rules?: any[];
  placeholder?: string;
  type?: 'text' | 'number';
    min?: number;
    max?: number;
}

const TableInput: React.FC<TableInputProps> = ({
    label, 
    name, 
    rules, 
    placeholder,
    // type = 'text'
    type = 'text',
    min,
    max,
    
}) => {
  const isNumber = type === 'number';

    return (
    <Form.Item
      label={label}
      name={name}
      rules={rules}
      validateTrigger={['onChange', 'onBlur']}
    >
      {isNumber ? (
        <InputNumber
          style={{ width: '100%' }}
          min={min}
          max={max}
          placeholder={placeholder || `Введите ${label.toLowerCase()}`}
        />
      ) : (
        <Input 
          type={type}
          placeholder={placeholder || `Введите ${label.toLowerCase()}`}
        />
      )}
    </Form.Item>
  );
}


export default TableInput