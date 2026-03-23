import { useState, useEffect } from 'react';
import TableCreatForm from './components/TablePopupForm';
import TableBtn from './components/tableBtn';
import DataTable from './components/Table';
import "antd/dist/antd.css";
import { Modal } from 'antd';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [tableData, setTableData] = useState(() => {
    const savedData = localStorage.getItem('tableData');
    return savedData ? JSON.parse(savedData) : [];
  });

  useEffect(() => {
    localStorage.setItem('tableData', JSON.stringify(tableData));
  }, [tableData]);

  const showModal = () => setIsModalOpen(true);
  const handleCancel = () => setIsModalOpen(false);

  const handleAddRecord = (record) => {
    const newRecord = {
      key: Date.now(),
      name: record.username,
      date: record.date.format ? record.date.format('YYYY-MM-DD') : record.date,
      number: record.number,
    };
    setTableData(prev => [...prev, newRecord]);
    setIsModalOpen(false);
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
          <TableCreatForm onAdd={handleAddRecord} />
        </Modal>
      </header>

      <section className="section__main" style={{ maxWidth: 1200, margin: '0 auto', padding: '0 16px' }}>
        <DataTable data={tableData} setData={setTableData} />
      </section>
    </div>
  );
};

export default App;