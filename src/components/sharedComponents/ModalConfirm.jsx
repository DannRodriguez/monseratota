import React from 'react';
import { Modal, ConfigProvider } from 'antd';
import { QuestionCircleOutlined } from '@ant-design/icons';
import '../../css/generics.scss'; 

const ModalConfirm = ({
  open,
  onClose,
  onConfirm,
  title = "Título por defecto",
  subtitle,
  confirmText = "Guardar Cambios",
  cancelText = "Cancelar",
  loading = false,
  children
}) => {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1677ff',
        },
      }}
    >
      <Modal
        className="generic-modal"
        open={open}
        onCancel={onClose}
        onOk={onConfirm}
        okText={confirmText}
        cancelText={cancelText}
        confirmLoading={loading}
        centered
        destroyOnClose
        title={
          <div className="generic-modal__header">
            <QuestionCircleOutlined />
            <span>{title}</span>
          </div>
        }
      >
        {subtitle && (
          <p className="generic-modal__subtitle">{subtitle}</p>
        )}
        
        <div className="generic-modal__body">
          {children}
        </div>
      </Modal>
    </ConfigProvider>
  );
};

export default ModalConfirm;