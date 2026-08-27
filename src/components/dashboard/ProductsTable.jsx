import React, { useState } from 'react';
import { Table, Button, Space, Typography } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import BaseScreenContainer from '../../components/sharedComponents/BaseScreenContainer';
import ModalDelete from '../sharedComponents/ModalDelete';
import '../../css/dashboard.scss';

const { Text } = Typography;

const ProductsTable = ({ 
  title = "Listado de Productos", 
  extraAction, 
  dataSource = [], 
  loading = false,
  onEdit,
  onDelete,
  rowSelection 
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [isModalDeleteOpen, setIsModalDeleteOpen] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState(null);

  const handleOpenModalDelete = (id) => {
    setSelectedDeleteId(id);
    setIsModalDeleteOpen(true);
  };

  const handleCloseModalDelete = () => {
    setIsModalDeleteOpen(false);
    setSelectedDeleteId(null);
  };

  const handleConfirmDelete = () => {
    if (selectedDeleteId !== null && onDelete) {
      onDelete(selectedDeleteId);
    }
    handleCloseModalDelete(); // ✅ Función corregida
  };

  const columns = [
    {
      title: 'Producto',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <div className="product-info">
          <div className="product-name">{record.name}</div>
          <Text type="secondary" className="product-details">
            SKU: {record.sku}
            <div className="product-barcode">
              Barcode: {record.barcode}
            </div>
          </Text>
        </div>
      ),
    },
    {
      title: 'Categoría',
      dataIndex: 'category',
      key: 'category',
    },
    {
      title: 'Precio',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `$${Number(price).toFixed(2)}`,
    },
    {
      title: 'Stock',
      dataIndex: 'stock',
      key: 'stock',
    },
    {
      title: 'Acciones',
      key: 'actions',
      render: (_, record) => (
        <Space size="middle">
          <Button 
            type="primary" 
            icon={<EditOutlined />} 
            onClick={() => onEdit && onEdit(record)}
          />
          <Button 
            danger 
            type="text" 
            icon={<DeleteOutlined />} 
            onClick={() => handleOpenModalDelete(record.id)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div className="products-table-container">
      <BaseScreenContainer title={title} extra={extraAction}>
        <Table 
          columns={columns} 
          dataSource={dataSource} 
          rowKey="id" 
          loading={loading}
          rowSelection={rowSelection}
          scroll={{ x: 'max-content' }}
          pagination={{ 
            current: currentPage,
            pageSize: pageSize,
            total: dataSource.length,
            showSizeChanger: true,
            pageSizeOptions: ['10', '20', '50'],
            onChange: (page, newSize) => {
              setCurrentPage(page);
              setPageSize(newSize);
            },
          }}
        />
      </BaseScreenContainer>

      <ModalDelete
        open={isModalDeleteOpen}
        onClose={handleCloseModalDelete}
        onConfirm={handleConfirmDelete}
        title="Eliminar producto"
        content="¿Estás seguro de querer eliminarlo?"
      />
    </div>
  );
};

export default ProductsTable;