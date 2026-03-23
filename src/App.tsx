import { useState } from 'react'

import TableCreatForm from './components/TablePopupForm';
import TableBtn from './components/tableBtn';
import DataTable from './components/Table';

import "antd/dist/antd.css";

// import type { DatePickerProps } from 'antd';
import { 
      // Table, 
      Modal,
      // Button, 
      // 
      // Col 
    } from 'antd';



  const App: React.FC = () => {
    
  // btn
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const showModal = () => {
    setIsModalOpen(true);
  };


    const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };



  // fornm

  return (
    <div className="content">
      <header 
        className="header"
        style={{
          maxWidth: '1200px',   
          margin: '0 auto',      
          width: '100%',         
          padding: '0 16px'  
        }}
        >

          <TableBtn 
            onClick={showModal}
            
          >
            Добавить запись
          
          </TableBtn>


          <Modal
            title="Ввод данных"
            closable={{ 'aria-label': 'Custom Close Button' }}
            open={isModalOpen}
            onOk={handleOk}
            onCancel={handleCancel}
            footer={null}
          >

          <TableCreatForm />


        </Modal>
    </header>

   

    <section 
      className="section__main"
      style={{
        maxWidth: '1200px',   
        margin: '0 auto',      
        width: '100%',         
        padding: '0 16px'  
      }}
    >

      <DataTable></DataTable>
     

    </section>

    </div>

  )
};

export default App;
