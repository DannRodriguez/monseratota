import React from 'react';
import { Card } from 'antd';

const BaseScreenContainer = ({ 
  children, 
  title, 
  extra, 
  className = '', 
  bodyStyle, 
  bodyClassName = '' 
}) => {
  return (
    <Card
      title={title}
      extra={extra}
      className={`shadow-sm border rounded w-100 ${className}`}
      styles={{ body: bodyStyle }}
      classNames={{ body: bodyClassName }}
    >
      {children}
    </Card>
  );
};

export default BaseScreenContainer;