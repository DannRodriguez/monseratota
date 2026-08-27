import React from 'react';
import Header from './Header';
import Footer from './Footer';

const MainLayout = ({ children, title, icon, extra }) => {
  return (
    <div 
      className="d-flex flex-column min-vh-100" 
      style={{ backgroundColor: '#f0f0f0' }}
    >
      <Header title={title} icon={icon} extra={extra} />

      <main className="flex-grow-1 container-fluid p-3 p-md-4 d-flex flex-column">
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;