import React from 'react';
import { Modal, Button } from 'antd';
import { ExclamationCircleOutlined } from '@ant-design/icons';
import '../../css/generics.scss';

/**
 * ModalDelete
 * @param {boolean} open - Controla la visibilidad del modal
 * @param {function} onClose - Función para cerrar el modal sin confirmar
 * @param {function} onConfirm - Función que ejecuta la eliminación en el servidor
 * @param {boolean} loading - Estado para deshabilitar botones mientras se procesa la petición
 * @param {string} title - Título del modal
 * @param {string} content - Mensaje de advertencia
 */
const ModalDelete = ({ 
  open, 
  onClose, 
  onConfirm, 
  loading = false,
  title = "Confirmar eliminación",
  content = "¿Estás seguro de querer eliminar este elemento permanentemente?"
}) => {
  return (
    <Modal
      className="generic-delete-modal"
      title={
        <span className="delete-modal-title">
          <ExclamationCircleOutlined className="delete-modal-icon" style={{ color: '#ff4d4f', marginRight: '8px' }} />
          {title}
        </span>
      }
      open={open}
      onCancel={!loading ? onClose : undefined} // Evita cerrar mientras carga
      centered
      destroyOnClose
      footer={[
        <Button 
          key="cancel" 
          onClick={onClose} 
          disabled={loading}
        >
          Cancelar
        </Button>,
        <Button 
          key="submit" 
          type="primary" 
          danger 
          loading={loading} 
          onClick={onConfirm}
        >
          Eliminar
        </Button>,
      ]}
    >
      <p className="delete-modal-content" style={{ marginTop: '10px' }}>
        {content}
      </p>
    </Modal>
  );
};

export default ModalDelete;