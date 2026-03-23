import React from 'react';
import { Button } from 'antd';

// Определяем тип пропсов
interface TableBtnProps {
  onClick: () => void;  // Функция, которая будет вызвана при клике
  children?: React.ReactNode; // Текст кнопки (опционально)
}

const TableBtn: React.FC<TableBtnProps> = ({ onClick, children }) => {
  return (
    <Button type="primary" onClick={onClick}>
      {children || 'Добавить'}
    </Button>
  );
};

export default TableBtn;