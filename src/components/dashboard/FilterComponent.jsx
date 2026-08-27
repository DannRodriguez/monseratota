import React from 'react';
import { Row, Col, Input, Button, Space, Select } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';

function FilterComponent({ 
  searchValue, 
  onSearchChange, 
  categoryValue, 
  onCategoryChange, 
  categories = [], 
  onSearch, 
  onReset 
}) {
  return (
    <div>
      <Row className="card-mg" gutter={[16, 16]}>
        <Col xs={24} md={24} xl={24}>
          <Space wrap className="w-100 justify-content-between">
            {/* Input y Select agrupados a la izquierda */}
            <Space wrap>
              <Input
                placeholder="Buscar por Nombre, SKU o Código de barras"
                value={searchValue}
                onChange={onSearchChange}
                onPressEnter={onSearch}
                prefix={<SearchOutlined />}
                style={{ width: 330 }}
                allowClear
              />

              <Select
                placeholder="Filtrar por Categoría"
                value={categoryValue || undefined}
                onChange={onCategoryChange}
                style={{ width: 170 }}
                allowClear
                options={categories.map((cat) => ({ label: cat, value: cat }))}
              />
            </Space>

            {/* Botones de acción a la derecha */}
            <Space>
              <Button
                type="primary"
                icon={<SearchOutlined />}
                onClick={onSearch}
              >
                Buscar
              </Button>

              <Button
                icon={<ReloadOutlined />}
                onClick={onReset}
              >
                Limpiar
              </Button>
            </Space>
          </Space>
        </Col>
      </Row>
    </div>
  );
}

export default FilterComponent;