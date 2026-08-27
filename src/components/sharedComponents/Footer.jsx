import React from 'react';
import { Typography } from 'antd';

const { Text } = Typography;

const Footer = () => {
  return (
    <footer className="bg-white border-top text-center py-3 mt-auto">
      <Text type="secondary">
        © {new Date().getFullYear()} Coleccionables Jaguar Dorado.
      </Text>
    </footer>
  );
};

export default Footer;