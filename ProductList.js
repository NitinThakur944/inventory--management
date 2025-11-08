import React, { useState, useEffect } from 'react';
import { quickSort } from '../utils/quickSort';
import { binarySearchMultiple } from '../utils/binarySearch';

function ProductList({ products, onEdit, onDelete }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortedProducts, setSortedProducts] = useState(products);
  const [originalProducts, setOriginalProducts] = useState(products);

  useEffect(() => {
    setSortedProducts(products);
    setOriginalProducts(products);
  }, [products]);

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      setSortedProducts(originalProducts);
      return;
    }
    
    const field = isNaN(searchTerm) ? 'name' : 'sku';
    const sortedArray = quickSort([...originalProducts], field);
  
    const foundProducts = binarySearchMultiple(sortedArray, searchTerm, field);
  
    if (foundProducts) {
      setSortedProducts(foundProducts);
    } else {
      setSortedProducts([]);
    }
  };
  
  const handleShowAll = () => {
    setSortedProducts(originalProducts);
    setSearchTerm('');
  };

  const handleSort = (field) => {
    const sorted = quickSort([...originalProducts], field);
    setSortedProducts(sorted);
  };

  return (
    <div>
      <div className="search-bar">
        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          placeholder="Search by Name or SKU"
        />
        <button onClick={handleSearch}>Search</button>
        <button onClick={handleShowAll}>Show All</button>
        <button onClick={() => handleSort('price')}>Sort by Price</button>
        <button onClick={() => handleSort('stock')}>Sort by Stock</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Stock</th>
            <th>SKU</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sortedProducts.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>
                No products found
              </td>
            </tr>
          ) : (
            sortedProducts.map((product) => (
              <tr key={product.sku}>
                <td>{product.name}</td>
                <td>${product.price}</td>
                <td>{product.stock}</td>
                <td>{product.sku}</td>
                <td>
                  <button onClick={() => onEdit(product)} className="edit">Edit</button>
                  <button onClick={() => onDelete(product.sku)} className="delete">Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;