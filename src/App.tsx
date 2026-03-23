import { useState } from 'react';

import TableCreatForm from './components/TablePopupForm';
import TableBtn from './components/tableBtn';
import DataTable from './components/Table';

import "antd/dist/antd.css";
import { Modal } from 'antd';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Здесь храним строки таблицы
  const [tableData, setTableData] = useState([]);

  const showModal = () => setIsModalOpen(true);
  const handleOk = () => setIsModalOpen(false);
  const handleCancel = () => setIsModalOpen(false);

  // функция для добавления записи из формы
  const handleAddRecord = (record) => {
    const newRecord = {
      key: Date.now(), // уникальный ключ
      name: record.username,
      date: record.date.format ? record.date.format('YYYY-MM-DD') : record.date,
      number: record.number,
    };
    setTableData(prev => [...prev, newRecord]);
    setIsModalOpen(false); // закрываем модал после добавления
  };

  return (
    <div className="content">
      <header className="header" style={{ maxWidth: 1200, margin: '0 auto', padding: '0 16px' }}>
        <TableBtn onClick={showModal}>Добавить запись</TableBtn>

        <Modal
          title="Ввод данных"
          open={isModalOpen}
          onCancel={handleCancel}
          footer={null}
        >
          {/* передаем функцию добавления */}
          <TableCreatForm onAdd={handleAddRecord} />
        </Modal>
      </header>

      <section className="section__main" style={{ maxWidth: 1200, margin: '0 auto', padding: '0 16px' }}>
        {/* передаем данные в таблицу */}
        <DataTable data={tableData} setData={setTableData} />
      </section>
    </div>
  )
};

export default App;