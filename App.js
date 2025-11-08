import React, { useState, useEffect } from 'react';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import EditForm from './components/EditForm';
import './styles.css';

function App() {
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem('products');
    return savedProducts ? JSON.parse(savedProducts) : [];
  });

  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  const addProduct = (product) => {
    const newProduct = { ...product };
    setProducts((prevProducts) => [...prevProducts, newProduct]);
  };

  const handleEditSave = (updatedProduct) => {
    setProducts((prevProducts) =>
      prevProducts.map((product) =>
        product.sku === updatedProduct.sku ? updatedProduct : product
      )
    );
  };

  const handleDeleteProduct = (sku) => {
    const isConfirmed = window.confirm('Are you sure you want to delete this product?');
    if (isConfirmed) {
      const updatedProducts = products.filter((product) => product.sku !== sku);
      setProducts(updatedProducts);
    }
  };

  const openEditPopup = (product) => setEditingProduct(product);
  const closeEditPopup = () => setEditingProduct(null);

  return (
    <div className="App">
      <h1>Inventory Management System</h1>
      <ProductForm onAddProduct={addProduct} />
      <ProductList
        products={products}
        onEdit={openEditPopup}
        onDelete={handleDeleteProduct}
      />

      {editingProduct && (
        <EditForm
          product={editingProduct}
          onSave={handleEditSave}
          onClose={closeEditPopup}
        />
      )}
    </div>
  );
}

export default App;