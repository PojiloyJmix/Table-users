import { 
    Table,
    Row, 
    Col,
    Button,
} from 'antd';

import WriteIcon from "./icons/write"
import Delete from "./icons/delete"

import '../styles/TableComponents.css'



const DataTable  = () => {
    
        const dataSource1 = [
        { key: '1', name: 'Mike' },
        ];

        const dataSource2 = [
        { key: '1', date: '2024-01-15' },
        ];

        const dataSource3 = [
        { key: '1', number: 100 },
        ];

        const dataSource4 = [
        { key: '1', actions: (
            <div style={{ display: 'flex', gap: 8 }}>
                <Button 
                    className='table_btn' 
                    type="primary" 
                    size="small"  
                    // onClick={showModal} 
                    onClick={() => handleEdit('1')}
                    
                    >
                    <WriteIcon></WriteIcon>
                </Button>
                <Button 
                    className='table_btn' 
                    type="primary" 
                    danger 
                    size="small" 
                    onClick={() => handleDelete('1')}
                    >

                    <Delete></Delete>
                </Button>
            </div>
        ) }
        ];


    // Колонки таблицы
    const columns1 = [
        {
        title: 'Имя',
        dataIndex: 'name',
        key: 'name',
        },
    ];


    const columns2 = [
        {
        title: 'Дата',
        dataIndex: 'date',
        key: 'date',
        },
    ];

        const columns3 = [
        {
        title: 'Число',
        dataIndex: 'number',
        key: 'number',
        },
    ];

        const columns4 = [
        {
        title: 'Действия',
        dataIndex: 'actions',
        key: 'actions',
        },
    ];



    return (
         <Row style={{ width: '100%' }}>
        <Col flex="28%"
        
        >
          <Table 
            dataSource={dataSource1}
              columns={columns1} 
            style={{ width: '100%' }}
            pagination={false}
          />
        </Col>
        
        <Col flex="28%">
          <Table 
            dataSource={dataSource2}
              columns={columns2} 
            style={{ width: '100%' }}
            pagination={false}
          />
        </Col>
        
        <Col flex="28%">
          <Table 
            dataSource={dataSource3}
              columns={columns3} 
            style={{ width: '100%' }}
            pagination={false}
          />
        </Col>

          <Col flex="16%">
          <Table 
            dataSource={dataSource4}
              columns={columns4} 
            style={{ width: '100%' }}
            pagination={false}
          />
        </Col>
      </Row>
    )
}


export default DataTable