import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Modal, Input, InputNumber, Button, Typography, Empty, Row, Col } from 'antd';
import { BarcodeOutlined, ShoppingCartOutlined, DollarOutlined, UserOutlined } from '@ant-design/icons';
import '../../css/dashboard.scss';

const { Text, Title } = Typography;

const PLATFORMS = [
  { id: 'ml', label: 'Mercado Libre', color: '#FFE600', textColor: '#2D3277' },
  { id: 'tiktok', label: 'TikTok Shop', color: '#000000', textColor: '#FFFFFF' },
  { id: 'personal', label: 'Venta Personal', color: '#1890FF', textColor: '#FFFFFF' },
];

const ProductsSelling = ({ open, onClose, products = [], onSell }) => {
  const username = useSelector((state) => state.auth?.username || state.user?.username);

  const [barcodeQuery, setBarcodeQuery] = useState('');
  const [foundProduct, setFoundProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const [totalSaleAmount, setTotalSaleAmount] = useState(null);
  const [employeeWhoSold, setEmployeeWhoSold] = useState('');

  // Inicializar o actualizar el nombre del empleado con el usuario actual logueado
  useEffect(() => {
    if (username) {
      setEmployeeWhoSold(username);
    }
  }, [username, open]);

  const isStockInsufficient = foundProduct && quantity > foundProduct.stock;

  const handleSearchBarcode = (value) => {
    setBarcodeQuery(value);
    const item = products.find((p) => String(p.barcode) === String(value).trim());
    if (item) {
      setFoundProduct(item);
      setQuantity(1);
      setTotalSaleAmount(null);
    } else {
      setFoundProduct(null);
    }
  };

  const handleSelectPlatform = (platformId) => {
    setSelectedPlatform(platformId);
  };

  const handleConfirmSell = () => {
    if (
      foundProduct &&
      selectedPlatform &&
      quantity > 0 &&
      !isStockInsufficient &&
      totalSaleAmount !== null &&
      totalSaleAmount >= 0
    ) {
      onSell({
        productId: foundProduct.id,
        selled_product_name: foundProduct.name,
        employee_who_soldit: employeeWhoSold || username || 'sistema', // <--- Nuevo parámetro añadido
        quantity,
        platform: selectedPlatform,
        totalPrice: totalSaleAmount,
      });
      handleClose();
    }
  };

  const handleClose = () => {
    setBarcodeQuery('');
    setFoundProduct(null);
    setQuantity(1);
    setSelectedPlatform(null);
    setTotalSaleAmount(null);
    setEmployeeWhoSold(username || '');
    onClose();
  };

  return (
    <Modal
      title={
        <div className="modal-title-info">
          <ShoppingCartOutlined className="modal-icon-info" />
          <span>Vender Producto</span>
        </div>
      }
      open={open}
      onCancel={handleClose}
      footer={[
        <Button key="cancel" onClick={handleClose}>
          Cancelar
        </Button>,
        <Button
          key="submit"
          type="primary"
          disabled={
            !foundProduct ||
            !selectedPlatform ||
            quantity <= 0 ||
            isStockInsufficient ||
            totalSaleAmount === null ||
            totalSaleAmount < 0
          }
          onClick={handleConfirmSell}
        >
          Confirmar Venta
        </Button>,
      ]}
      centered
      destroyOnClose
      width={600}
    >
      <div className="selling-modal-container">
        {/* Buscador por código de barras */}
        <div className="selling-field">
          <Text bold className="field-label">Código de Barras:</Text>
          <Input.Search
            placeholder="Escanea o escribe el código de barras"
            prefix={<BarcodeOutlined />}
            value={barcodeQuery}
            onChange={(e) => handleSearchBarcode(e.target.value)}
            onSearch={handleSearchBarcode}
            enterButton="Buscar"
            allowClear
            size="large"
          />
        </div>

        {foundProduct ? (
          <div className="product-sale-details">
            <div className="product-summary-card">
              <Title level={5} className="m-0">{foundProduct.name}</Title>
              <Text type="secondary">
                Stock disponible: <strong>{foundProduct.stock}</strong> unidades
              </Text>
            </div>

            {/* Empleado que realiza la venta */}
            <div className="selling-field mt-3">
              <Text bold className="field-label">Empleado que realiza la venta:</Text>
              <Input
                prefix={<UserOutlined />}
                placeholder="Nombre del empleado"
                value={employeeWhoSold}
                onChange={(e) => setEmployeeWhoSold(e.target.value)}
                readOnly={true}
                size="large"
              />
            </div>

            {/* Cantidad a vender */}
            <div className="selling-field mt-3">
              <Text bold className="field-label">Cantidad a vender:</Text>
              <div className={isStockInsufficient ? 'input-error' : ''}>
                <InputNumber
                  min={1}
                  value={quantity}
                  onChange={(val) => setQuantity(val || 1)}
                  className="w-100"
                  size="large"
                  status={isStockInsufficient ? 'error' : ''}
                />
              </div>

              {/* Mensaje redondeado de error */}
              {isStockInsufficient && (
                <div className="stock-warning-message">
                  No cuenta con stock suficiente, actualice.
                </div>
              )}
            </div>

            {/* Selección de plataforma */}
            <div className="selling-field mt-3">
              <Text bold className="field-label">Plataforma de Venta:</Text>
              <Row gutter={[12, 12]} className="mt-2">
                {PLATFORMS.map((platform) => (
                  <Col xs={24} sm={8} key={platform.id}>
                    <Button
                      block
                      size="large"
                      className={`platform-btn ${selectedPlatform === platform.id ? 'active' : ''}`}
                      style={{
                        backgroundColor: selectedPlatform === platform.id ? platform.color : '#f5f5f5',
                        color: selectedPlatform === platform.id ? platform.textColor : '#333',
                        borderColor: selectedPlatform === platform.id ? platform.color : '#d9d9d9',
                      }}
                      onClick={() => handleSelectPlatform(platform.id)}
                    >
                      {platform.label}
                    </Button>
                  </Col>
                ))}
              </Row>
            </div>

            {/* Ingreso manual del Total de la venta */}
            {selectedPlatform && !isStockInsufficient && (
              <div className="selling-field mt-3">
                <Text bold className="field-label">Total de la Venta:</Text>
                <InputNumber
                  min={0}
                  step={0.01}
                  prefix={<DollarOutlined />}
                  placeholder="Ingrese el monto total vendido"
                  value={totalSaleAmount}
                  onChange={(val) => setTotalSaleAmount(val)}
                  className="w-100"
                  size="large"
                  precision={2}
                />
              </div>
            )}
          </div>
        ) : (
          barcodeQuery && (
            <Empty
              description="No se encontró ningún producto con ese código de barras"
              className="mt-4"
            />
          )
        )}
      </div>
    </Modal>
  );
};

export default ProductsSelling;