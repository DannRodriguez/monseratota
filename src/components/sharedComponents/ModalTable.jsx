import React from 'react';
import { Modal, Table, Typography } from 'antd';

const { Text } = Typography;

// Función auxiliar inteligente para ordenar dinámicamente según el tipo de dato
const dynamicSorter = (dataIndex) => (a, b) => {
  let valA = a[dataIndex];
  let valB = b[dataIndex];

  // Si son nulos o indefinidos, manejarlos con seguridad
  if (valA === undefined || valA === null) return -1;
  if (valB === undefined || valB === null) return 1;

  // Si son porcentajes (ej. "85%" o "85.5%"), limpiarlos para ordenarlos numéricamente
  if (typeof valA === 'string' && valA.endsWith('%') && typeof valB === 'string' && valB.endsWith('%')) {
    valA = parseFloat(valA);
    valB = parseFloat(valB);
  }

  // Si son estrictamente números
  if (typeof valA === 'number' && typeof valB === 'number') {
    return valA - valB;
  }

  // Si son fechas con formato estándar o strings alfanuméricos
  return String(valA).localeCompare(String(valB), 'es', { numeric: true, sensitivity: 'base' });
};

const ModalTable = ({ 
  open, 
  onClose, 
  title = "Detalle de Registros", 
  dataSource = [], 
  columns = [], 
  loading = false 
}) => {
  // Mapeamos las columnas que llegan para inyectarles el ordenador dinámico automáticamente
  const enhancedColumns = columns.map((col) => ({
    ...col,
    // Si la columna ya trae un sorter personalizado lo respeta, si no, le asigna el dinámico universal
    sorter: col.sorter || (col.dataIndex ? dynamicSorter(col.dataIndex) : undefined),
    sortDirections: ['ascend', 'descend'], // Permite alternar entre ascendente y descendente
  }));

  return (
    <Modal
      title={<Text strong style={{ fontSize: '16px' }}>{title}</Text>}
      open={open}
      onCancel={onClose}
      footer={null}
      centered
      width={800}
      destroyOnClose
    >
      <div className="modal-table-container py-2">
        <Table
          dataSource={dataSource}
          columns={enhancedColumns}
          loading={loading}
          pagination={{ pageSize: 5 }}
          scroll={{ x: 'max-content' }}
          locale={{ emptyText: 'No hay datos disponibles para mostrar' }}
        />
      </div>
    </Modal>
  );
};

export default ModalTable;