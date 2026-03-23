import { Table, Button } from 'antd';
import WriteIcon from "./icons/write";
import Delete from "./icons/delete";
import '../styles/TableComponents.css';

const DataTable = ({ data, setData, onEdit }) => {

    const handleEdit = (key) => {
        const record = data.find(item => item.key === key);
        onEdit(record);
    };

    const handleDelete = (key) => {
        setData(prev => prev.filter(item => item.key !== key));
    };

    const columns = [
        { title: 'Имя', dataIndex: 'name', key: 'name' },
        { title: 'Дата', dataIndex: 'date', key: 'date' },
        { title: 'Число', dataIndex: 'number', key: 'number' },
        { 
          title: 'Действия', 
          key: 'actions',
          render: (_, record) => (
            <div style={{ display: 'flex', gap: 8 }}>
              <Button className='table_btn' type="primary" size="small" onClick={() => handleEdit(record.key)}>
                <WriteIcon />
              </Button>
              <Button className='table_btn' type="primary" danger size="small" onClick={() => handleDelete(record.key)}>
                <Delete />
              </Button>
            </div>
          )
        }
    ];

    return <Table dataSource={data} columns={columns} rowKey="key" pagination={false} />;
};

export default DataTable;