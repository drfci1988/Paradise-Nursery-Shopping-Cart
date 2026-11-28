import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice'; // تأكدي أن اسم الملف مطابق للي عملناه

// بيانات تجريبية للنباتات (يجب أن تحتوي على 6 نباتات على الأقل حسب معايير التقييم عادة)
const plantsData = [
  { id: 1, name: 'Snake Plant', price: 15, category: 'Indoor', image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=500' },
  { id: 2, name: 'Monstera Deliciosa', price: 25, category: 'Indoor', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500' },
  { id: 3, name: 'Fiddle Leaf Fig', price: 30, category: 'Indoor', image: 'https://images.unsplash.com/photo-1597055181300-e3633a917b2c?w=500' },
  { id: 4, name: 'Aloe Vera', price: 12, category: 'Succulent', image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=500' },
  { id: 5, name: 'Peace Lily', price: 20, category: 'Indoor', image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=500' },
  { id: 6, name: 'ZZ Plant', price: 18, category: 'Indoor', image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=500' },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items); // لجلب حالة السلة
  
  // حالة محلية لفلترة النباتات حسب الفئة (Indoor, Succulent, etc.)
  const [filter, setFilter] = useState('All');

  // دالة الفلترة
  const filteredPlants = filter === 'All' 
    ? plantsData 
    : plantsData.filter(plant => plant.category === filter);

  // دالة إضافة منتج للسلة
  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    alert(`${plant.name} added to cart!`);
  };

  // التأكد مما إذا كان المنتج موجوداً في السلة أم لا (لتغيير نص الزر)
  const isInCart = (id) => {
    return cartItems.some(item => item.id === id);
  };

  return (
    <div className="product-list-container" style={{ padding: '20px' }}>
      <h2>Our Plants</h2>
      
      {/* أزرار الفلترة */}
      <div className="filters" style={{ marginBottom: '20px' }}>
        <button onClick={() => setFilter('All')}>All</button>
        <button onClick={() => setFilter('Indoor')}>Indoor</button>
        <button onClick={() => setFilter('Succulent')}>Succulents</button>
      </div>

      {/* عرض المنتجات */}
      <div className="plants-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {filteredPlants.map((plant) => (
          <div key={plant.id} className="plant-card" style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', textAlign: 'center' }}>
            <img src={plant.image} alt={plant.name} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '5px' }} />
            <h3>{plant.name}</h3>
            <p>Category: {plant.category}</p>
            <p><strong>${plant.price}</strong></p>
            
            {/* زر الإضافة للسلة - يتغير النص إذا كان المنتج في السلة */}
            <button 
              onClick={() => handleAddToCart(plant)}
              disabled={isInCart(plant.id)} // تعطيل الزر إذا كان في السلة
              style={{ 
                padding: '10px 20px', 
                backgroundColor: isInCart(plant.id) ? '#ccc' : '#28a745', 
                color: 'white', 
                border: 'none', 
                borderRadius: '5px',
                cursor: isInCart(plant.id) ? 'not-allowed' : 'pointer'
              }}
            >
              {isInCart(plant.id) ? 'Added to Cart' : 'Add to Cart'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
