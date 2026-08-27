import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { Button, Typography, Row, Col, message } from 'antd';
import MainLayout from '../../components/sharedComponents/MainLayout';
import BaseScreenContainer from '../../components/sharedComponents/BaseScreenContainer';
import Sphere from './Sphere';
import ModalTable from '../sharedComponents/ModalTable';
import apiClient from '../../util/apiClient';
import '../../css/sales.scss';
import { formatDate }from '../../util/funciones'
import LogoutButton from '../sharedComponents/LogoutButton';


const { Title, Text } = Typography;

const Sales = () => {
  const username = useSelector((state) => state.auth?.username || state.user?.username);

  // Estados para las esferas
  const [spheresLoading, setSpheresLoading] = useState(true);
  const [salesData, setSalesData] = useState({
    totalInventoryValue: 0,
    totalSalesValue: 0,
  });

  // Estados para controlar el modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalLoading, setModalLoading] = useState(false);
  const [modalData, setModalData] = useState([]);
  const [modalColumns, setModalColumns] = useState([]);

  // Función para consumir el servicio de las esferas
  const fetchSalesSpheres = async () => {
    setSpheresLoading(true);
    try {
      const response = await apiClient.get('/api/v1/salesSpheres');
      setSalesData({
        totalInventoryValue: response.data.totalInventoryValue ?? 0,
        totalSalesValue: response.data.totalSalesValue ?? 0,
      });
    } catch (error) {
      console.error('Error al cargar los datos de las esferas:', error);
      message.error('No se pudieron cargar los indicadores de rendimiento.');
    } finally {
      setSpheresLoading(false);
    }
  };

  useEffect(() => {
    fetchSalesSpheres();
  }, []);

  // Función al hacer clic en una esfera
  const handleSphereClick = async (sphereType) => {
    if (sphereType === 'sales') {
      setModalTitle('Detalle de Ventas Totales');
      setModalColumns([
        { title: 'ID Venta', dataIndex: 'sales', key: 'sales' },
        { title: 'Nombre del Producto', dataIndex: 'selled_product_name', key: 'selled_product_name' },
        { title: 'Cantidad Vendida', dataIndex: 'stock_sold', key: 'stock_sold' },
        { 
          title: 'Precio Total Vendido', 
          dataIndex: 'sold_price', 
          key: 'sold_price',
          render: (val) => `$${Number(val || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` 
        },
        { title: 'Tipo de Venta', dataIndex: 'type_of_sale', key: 'type_of_sale' },
        { title: 'Persona que Registró', dataIndex: 'employee_who_soldit', key: 'employee_who_soldit' },
        { title: 'Fecha de Venta', dataIndex: 'sold_at', key: 'sold_at' },
      ]);

      setIsModalOpen(true);
      setModalLoading(true);

      try {
        const response = await apiClient.get('/api/v1/sales/listAllSales');
        const formattedData = (response.data || []).map((item) => ({
          ...item,
          key: item.sales || Math.random(),
          sold_at: formatDate(item.sold_at),
        }));
        setModalData(formattedData);
      } catch (error) {
        console.error('Error al listar las ventas:', error);
        message.error('No se pudieron cargar los detalles de las ventas.');
        setModalData([]);
      } finally {
        setModalLoading(false);
      }

    } else {
      // --- DETALLE DE INVENTARIO (CONSUME listAllProducts) ---
      setModalTitle('Detalle de Inventario');
      setModalColumns([
        { title: 'ID del Producto', dataIndex: 'id_product', key: 'id_product' },
        { title: 'Nombre del Producto', dataIndex: 'product_name', key: 'product_name' },
        { title: 'Cantidad de Stock', dataIndex: 'stock_count', key: 'stock_count' },
        { 
          title: 'Precio', 
          dataIndex: 'price', 
          key: 'price',
          render: (val) => `$${Number(val || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` 
        },
        { title: 'Última Actualización por', dataIndex: 'user_who_update', key: 'user_who_update' },
        { title: 'Fecha de Actualización', dataIndex: 'updated_at', key: 'updated_at' },
      ]);

      setIsModalOpen(true);
      setModalLoading(true);

      try {
        const response = await apiClient.get('/api/v1/products/listAllProducts');
        
        // Mapeamos y aplanamos el objeto anidado 'stock'
        const formattedData = (response.data || []).map((item) => ({
          key: item.id_product || Math.random(),
          id_product: item.id_product,
          product_name: item.product_name,
          stock_count: item.stock?.stock_count ?? 0,
          price: item.price,
          user_who_update: item.stock?.user_who_update || '-',
          updated_at: formatDate(item.stock?.updated_at),
        }));

        setModalData(formattedData);
      } catch (error) {
        console.error('Error al listar los productos del inventario:', error);
        message.error('No se pudieron cargar los detalles del inventario.');
        setModalData([]);
      } finally {
        setModalLoading(false);
      }
    }
  };

  return (
    <MainLayout
      title="Historial de Ventas"
      icon={ShoppingCartOutlined}
      extra={<LogoutButton/>}
    >
      {/* Primer BaseScreenContainer */}
      <BaseScreenContainer className="mb-4">
        <div className="sales-welcome-section">
          <Title level={4}>Bienvenido al panel de seguimiento</Title>
          <Text type="secondary">
            Aquí podrás visualizar métricas y el estado del flujo de ventas en tiempo real.
          </Text>
        </div>
      </BaseScreenContainer>

      {/* Segundo BaseScreenContainer con las esferas conectadas al backend */}
      <BaseScreenContainer title="Indicadores de Rendimiento" className="mb-4">
        <Row gutter={[24, 24]} justify="center" align="middle" className="spheres-row">
          <Col xs={24} sm={12} md={12} lg={8} className="d-flex justify-content-center">
            <Sphere 
              title="Ventas Totales" 
              value={`$${salesData.totalSalesValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} 
              caption="Monto total de ventas realizadas" 
              loading={spheresLoading}
              onClick={() => handleSphereClick('sales')}
            />
          </Col>
          <Col xs={24} sm={12} md={12} lg={8} className="d-flex justify-content-center">
            <Sphere 
              title="Inventario" 
              value={`$${salesData.totalInventoryValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} 
              caption="Valor total del inventario actual" 
              loading={spheresLoading}
              onClick={() => handleSphereClick('inventory')}
            />
          </Col>
        </Row>
      </BaseScreenContainer>

      {/* Componente Modal Genérico con Tabla */}
      <ModalTable
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalTitle}
        dataSource={modalData}
        columns={modalColumns}
        loading={modalLoading}
      />
    </MainLayout>
  );
};

export default Sales;