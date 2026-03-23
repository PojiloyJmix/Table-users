import { useState, useEffect } from 'react';
import TableCreatForm from './components/TablePopupForm';
import TableBtn from './components/tableBtn';
import DataTable from './components/Table';
import "antd/dist/antd.css";
import { Modal } from 'antd';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false); 
  const [editingRecord, setEditingRecord] = useState(null); 


  const [tableData, setTableData] = useState(() => {
    const savedData = localStorage.getItem('tableData');
    return savedData ? JSON.parse(savedData) : [];
  });


  useEffect(() => {
    localStorage.setItem('tableData', JSON.stringify(tableData));
  }, [tableData]);

  const showModal = () => setIsModalOpen(true);
  const handleCancel = () => setIsModalOpen(false);

  
  const showEditModal = (record) => {
    setEditingRecord(record);
    setIsEditModalOpen(true);
  };

  const handleEditCancel = () => {
    setIsEditModalOpen(false);
    setEditingRecord(null);
  };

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


  const handleUpdateRecord = (record) => {
    const updatedRecord = {
      ...editingRecord,
      name: record.username,
      date: record.date.format ? record.date.format('YYYY-MM-DD') : record.date,
      number: record.number,
    };
    
    setTableData(prev => prev.map(item => 
      item.key === editingRecord.key ? updatedRecord : item
    ));
    
    setIsEditModalOpen(false);
    setEditingRecord(null);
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

       
        <Modal
          title="Редактирование записи"
          open={isEditModalOpen}
          onCancel={handleEditCancel}
          footer={null}
        >
          {editingRecord && (
            <TableCreatForm 
              onAdd={handleUpdateRecord} 
              initialValues={{
                username: editingRecord.name,
                date: editingRecord.date,
                number: editingRecord.number
              }}
              isEdit={true}
            />
          )}
        </Modal>
      </header>

      <section className="section__main" style={{ maxWidth: 1200, margin: '0 auto', padding: '0 16px' }}>
        <DataTable 
          data={tableData} 
          setData={setTableData}
          onEdit={showEditModal}
        />
      </section>
    </div>
  );
};

export default App;