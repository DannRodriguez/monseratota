import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { ShoppingCartOutlined, PlusOutlined, DollarOutlined } from '@ant-design/icons';
import { Button, message } from 'antd';
import MainLayout from '../../components/sharedComponents/MainLayout';
import BaseScreenContainer from '../../components/sharedComponents/BaseScreenContainer';
import FilterComponent from './FilterComponent'; 
import ProductsTable from './ProductsTable';
import ProductEditModal from './EditCard';
import ProductsSelling from './ProductSelling';
import apiClient from '../../util/apiClient'; 
import { categoryList } from '../../util/constantes'; 
import '../../css/dashboard.scss';
import LogoutButton from '../sharedComponents/LogoutButton';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const username = useSelector((state) => state.auth?.username || state.user?.username);

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryTerm, setCategoryTerm] = useState(null);

  const [appliedSearch, setAppliedSearch] = useState('');
  const [appliedCategory, setAppliedCategory] = useState(null);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSellingOpen, setIsSellingOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get('/api/v1/products/listAllProducts');
      const data = response.data;

      const formattedProducts = data.map((item) => ({
        id: item.id_product,
        name: item.product_name,
        sku: item.sku,
        barcode: item.barcode,
        category: item.category,
        price: item.price,
        stock: item.stock?.stock_count ?? 0, 
      }));

      setProducts(formattedProducts);
    } catch (error) {
      console.error('Error al cargar productos:', error);
      message.error('No se pudieron cargar los productos del servidor.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleNewProduct = () => {
    setSelectedProduct(null);
    setIsModalOpen(true);
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleSaveProduct = async (savedProduct) => {
    // Definimos el payload común que espera tu API
    const payload = {
      product_name: savedProduct.name,
      sku: savedProduct.sku,
      barcode: savedProduct.barcode,
      price: savedProduct.price,
      category: savedProduct.category,
      stock_count: savedProduct.stock,
      user_who_update: username || 'sistema',
    };

    try {
      if (savedProduct.id) {
        // --- AQUÍ LA LLAMADA PUT PARA ACTUALIZAR ---
        await apiClient.put(`/api/v1/products/${savedProduct.id}`, payload);
        message.success('Producto actualizado exitosamente');
      } else {
        // --- LLAMADA POST PARA REGISTRO NUEVO ---
        await apiClient.post('/api/v1/products/registerProducts', payload);
        message.success('Producto registrado exitosamente');
      }
      
      // Refrescamos la tabla después de cualquier operación
      fetchProducts();
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error al guardar el producto:', error);
      message.error(error.response?.data?.message || 'No se pudo guardar el producto.');
    }
  };

 const handleDeleteProduct = async (productId) => {
    try {
      // Llamada al endpoint de borrado
      await apiClient.delete(`/api/v1/products/${productId}`);
      
      // Si la petición es exitosa, actualizamos el estado local
      message.success('Producto eliminado correctamente');
      fetchProducts(); // Recargamos la lista desde el servidor
    } catch (error) {
      console.error('Error al eliminar el producto:', error);
      message.error(error.response?.data?.message || 'No se pudo eliminar el producto.');
    }
  };
  // Función corregida para procesar la venta enviando el precio correspondiente
  const handleProcessSale = async (saleData) => {
    try {
      const payload = {
        id_product: saleData.productId,
        stock_sold: saleData.quantity,
        sold_price: saleData.totalPrice, // Asegura que se envíe el valor monetario ingresado en el modal
        type_of_sale: saleData.platform === 'ml' ? 'MERCADO LIBRE' : saleData.platform === 'tiktok' ? 'TIKTOK SHOP' : 'VENTA PERSONAL',
        selled_product_name: saleData.selled_product_name,
        employee_who_soldit: username,
      };

      await apiClient.post('/api/v1/sales/sellingProduct', payload);
      message.success('¡Venta realizada con éxito!');
      
      fetchProducts();
      setIsSellingOpen(false);
    } catch (error) {
      console.error('Error al procesar la venta:', error);
      message.error(error.response?.data?.message || 'No se pudo completar la venta.');
    }
  };

  const handleSearch = () => {
    setAppliedSearch(searchTerm);
    setAppliedCategory(categoryTerm);
  };

  const handleResetSearch = () => {
    setSearchTerm('');
    setCategoryTerm(null);
    setAppliedSearch('');
    setAppliedCategory(null);
  };

  const filteredProducts = products.filter((product) => {
    const query = appliedSearch.toLowerCase().trim();
    const filterCat = appliedCategory ? appliedCategory.trim() : '';

    let textMatch = true;
    if (query) {
      const nameMatch = String(product.name || '').toLowerCase().includes(query);
      const skuMatch = String(product.sku || '').toLowerCase().includes(query);
      const barcodeValue = product.barcode !== undefined ? product.barcode : product.barCode;
      const barcodeMatch = String(barcodeValue || '').toLowerCase() === query; 

      textMatch = nameMatch || skuMatch || barcodeMatch;
    }

    let categoryMatch = true;
    if (filterCat) {
      categoryMatch = String(product.category || '').trim().toLowerCase() === filterCat.toLowerCase();
    }

    return textMatch && categoryMatch;
  });

  return (
    <MainLayout
      title="Panel de Administración"
      icon={ShoppingCartOutlined}
      extra={<LogoutButton/>}
    >
      <BaseScreenContainer title="Filtros de Búsqueda de Productos" className="mb-4">
        <FilterComponent
          searchValue={searchTerm}
          onSearchChange={(e) => setSearchTerm(e.target.value)}
          categoryValue={categoryTerm}
          onCategoryChange={(value) => setCategoryTerm(value)}
          categories={categoryList}
          onSearch={handleSearch}
          onReset={handleResetSearch}
        />
      </BaseScreenContainer>

      <ProductsTable 
        title="Listado de Productos"
        loading={loading}
        extraAction={
          <div className="table-header-actions">
            <Button 
              type="primary" 
              icon={<PlusOutlined />} 
              onClick={handleNewProduct}
            >
              Nuevo producto
            </Button>
            <Button 
              type="primary" 
              className="btn-sell-action"
              icon={<DollarOutlined />} 
              onClick={() => setIsSellingOpen(true)}
            >
              Vender
            </Button>
          </div>
        }
        dataSource={filteredProducts}
        onEdit={handleEditProduct}
        onDelete={handleDeleteProduct}
      />

      <ProductEditModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveProduct}
        productData={selectedProduct}
        categories={categoryList}
      />

      <ProductsSelling
        open={isSellingOpen}
        onClose={() => setIsSellingOpen(false)}
        products={products}
        onSell={handleProcessSale}
      />
    </MainLayout>
  );
};

export default Dashboard;