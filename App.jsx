import React, { useState } from 'react';
import './App.css';
import ProductList from './ProductList';

function App() {
  // حالة لتحديد ما إذا كان المستخدم ضغط على Get Started أم لا
  const [showProductList, setShowProductList] = useState(false);

  return (
    <div className="landing-page">
      <h1>Paradise Nursery</h1>
      {/* النص المطلوب بالظبط */}
      <p>Welcome to Paradise Nursery</p>
      
      {/* زر Get Started */}
      <button className="get-started-btn" onClick={() => setShowProductList(true)}>
        Get Started
      </button>

      {/* عرض قائمة المنتجات بعد الضغط على الزر */}
      {showProductList && <ProductList />}
    </div>
  );
}

export default App;
