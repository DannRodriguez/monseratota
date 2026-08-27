import React from 'react';
import { Typography, Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';

const { Text } = Typography;

const Sphere = ({ title = "Meta", value = "75%", caption = "Nivel de cumplimiento", loading = false, onClick }) => {
  // Icono personalizado para el spinner de Ant Design
  const antIcon = <LoadingOutlined className='sphere-values' spin />;

  return (
    <div className="liquid-sphere-wrapper" onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      <div className="liquid-sphere">
        <div className="liquid-wave"></div>
        <div className="liquid-wave-bg"></div>
        <div className="sphere-content">
          <span className="sphere-title">{title}</span>
          <div className="sphere-value-container" style={{ minHeight: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {loading ? (
              <Spin indicator={antIcon} />
            ) : (
              <span className="sphere-value">{value}</span>
            )}
          </div>
        </div>
      </div>
      <Text type="secondary" className="sphere-caption">
        {caption}
      </Text>
    </div>
  );
};

export default Sphere;