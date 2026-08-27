import React from 'react';
import { Typography, Space } from 'antd';
import { AppstoreOutlined, HomeOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { Link, useLocation } from 'react-router-dom';
import '../../css/mainLayout.scss';

const { Title } = Typography;

const Header = ({ title = 'Sistema', icon: Icon = AppstoreOutlined, extra }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="d-flex justify-content-between align-items-center bg-white border-bottom shadow-sm px-4 py-3 system-header">
      <Space align="center" size="large">
        <Space align="center" size="middle">
          {Icon && <Icon className="header-main-icon" />}
          <Title level={4} className="m-0">
            {title}
          </Title>
        </Space>

        {/* Rutas de navegación */}
        <Space align="center" size="small" className="header-nav-links">
          <Link to="/dashboard" className={`header-nav-item ${isActive('/') ? 'active' : ''}`}>
            <HomeOutlined /> Home
          </Link>
          <Link to="/sales" className={`header-nav-item ${isActive('/ventas') ? 'active' : ''}`}>
            <ShoppingCartOutlined /> Ventas realizadas
          </Link>
        </Space>
      </Space>

      {extra && <div>{extra}</div>}
    </header>
  );
};

export default Header;