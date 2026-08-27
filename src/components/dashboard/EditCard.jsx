import React, { useState, useEffect } from 'react';
import { Modal, Form, Input, InputNumber, Select } from 'antd';
import { InfoCircleOutlined } from '@ant-design/icons';
import ModalConfirm from '../sharedComponents/ModalConfirm';
import '../../css/generics.scss';

const { Option } = Select;

const EditCard = ({ 
  open, 
  onClose, 
  onSave, 
  productData, 
  categories = [] 
}) => {
  const [form] = Form.useForm();
  
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [pendingValues, setPendingValues] = useState(null);

  // Evalúa si es edición o creación
  const isEditMode = Boolean(productData && productData.id);
  const modalTitle = isEditMode ? "Editar Producto" : "Nuevo Producto";

  useEffect(() => {
    if (productData && open) {
      form.setFieldsValue({
        name: productData.name,
        sku: productData.sku,
        barcode: productData.barcode,
        price: productData.price,
        category: productData.category,
        stock: productData.stock,
      });
    } else {
      form.resetFields();
    }
  }, [productData, open, form]);

  const handlePreSave = () => {
    form.validateFields()
      .then((values) => {
        if (isEditMode) {
          setPendingValues(values);
          setIsConfirmOpen(true);
        } else {
          onSave(values);
          onClose();
        }
      })
      .catch((info) => {
        console.log('Error de validación:', info);
      });
  };

  const handleFinalConfirm = () => {
    if (pendingValues) {
      onSave({ ...productData, ...pendingValues });
    }
    setIsConfirmOpen(false);
    onClose();
  };

  const handleCancelConfirm = () => {
    setIsConfirmOpen(false);
    setPendingValues(null);
  };

  return (
    <>
      <Modal
        title={
          <div className="modal-title-info">
            <InfoCircleOutlined className="modal-icon-info" />
            <span>{modalTitle}</span>
          </div>
        }
        open={open}
        onCancel={onClose}
        onOk={handlePreSave}
        okText={isEditMode ? "Guardar Cambios" : "Guardar"}
        cancelText="Cancelar"
        centered
        destroyOnClose
      >
        <Form
          form={form}
          layout="vertical"
          name="edit_product_form"
        >
          <Form.Item
            name="name"
            label="Nombre del producto:"
            rules={[{ required: true, message: 'Ingresa el nombre del producto' }]}
          >
            <Input placeholder="Ej. Jaguar Dorado" />
          </Form.Item>

          <Form.Item
            name="sku"
            label="SKU:"
            rules={[{ required: true, message: 'Ingresa el SKU' }]}
          >
            <Input placeholder="Ej. CCP-SCCOR-01" />
          </Form.Item>

          <Form.Item
            name="barcode"
            label="Código de barras:"
            rules={[{ required: true, message: 'Ingresa el código de barras del producto' }]}
          >
            <Input placeholder="Ej. 750123456789" />
          </Form.Item>

          <Form.Item
            name="price"
            label="Precio:"
            rules={[{ required: true, message: 'Ingresa el precio' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              prefix="$"
              min={0}
              precision={2}
              placeholder="0.00"
            />
          </Form.Item>

          <Form.Item
            name="category"
            label="Categoría:"
            rules={[{ required: true, message: 'Selecciona una categoría' }]}
          >
            <Select placeholder="Selecciona una categoría">
              {categories.map((cat) => (
                <Option key={cat} value={cat}>
                  {cat}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="stock"
            label="Stock:"
            rules={[{ required: true, message: 'Ingresa la cantidad en stock' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              min={0}
              precision={0}
              placeholder="0"
            />
          </Form.Item>
        </Form>
      </Modal>

      <ModalConfirm
        open={isConfirmOpen}
        onClose={handleCancelConfirm}
        onConfirm={handleFinalConfirm}
        title="Confirmar Cambios"
        subtitle="¿Estás seguro de querer realizar los cambios?"
        confirmText="Aceptar"
        cancelText="Cancelar"
      />
    </>
  );
};

export default EditCard;