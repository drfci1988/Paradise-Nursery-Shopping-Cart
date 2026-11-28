import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

const plantsData = [
  { id: 1, name: 'Snake Plant', price: 15, category: 'Indoor', image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=500' },
  { id: 2, name: 'Monstera Deliciosa', price: 25, category: 'Indoor', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500' },
  { id: 3, name: 'Fiddle Leaf Fig', price: 30, category: 'Indoor', image: 'https://images.unsplash.com/photo-1597055181300-e3633a917b2c?w=500' },
  { id: 4, name: 'Aloe Vera', price: 12, category: 'Succulent', image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=500' },
  { id: 5, name: 'Echeveria', price: 8, category: 'Succulent', image: 'https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?w=500' },
  { id: 6, name: 'ZZ Plant', price: 18, category: 'Indoor', image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=500' },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity); // لجلب عدد العناصر للسلة
  
  const [filter, setFilter] = useState('All');

  const filteredPlants = filter === 'All' 
    ? plantsData 
    : plantsData.filter(plant => plant.category === filter);

  // تجميع النباتات حسب الفئة
  const groupedPlants = filteredPlants.reduce((acc, plant) => {
    if (!acc[plant.category]) {
      acc[plant.category] = [];
    }
    acc[plant.category].push(plant);
    return acc;
  }, {});

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const isInCart = (id) => {
    return cartItems.some(item => item.id === id);
  };

  return (
    <div className="product-list-container" style={{ padding: '20px' }}>
      
      {/* شريط التنقل (Navbar) مع عدد عناصر السلة */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', backgroundColor: '#f4f4f4', marginBottom: '20px', borderRadius: '5px' }}>
        <h2>Paradise Nursery</h2>
        <div>
          <span style={{ fontWeight: 'bold' }}>🛒 Cart: {totalQuantity}</span>
        </div>
      </nav>

      <div className="filters" style={{ marginBottom: '20px' }}>
        <button onClick={() => setFilter('All')} style={{ marginRight: '10px' }}>All Plants</button>
        <button onClick={() => setFilter('Indoor')} style={{ marginRight: '10px' }}>Indoor Plants</button>
        <button onClick={() => setFilter('Succulent')}>Succulents</button>
      </div>

      {/* عرض النباتات حسب الفئة */}
      {Object.keys(groupedPlants).map((category) => (
        <div key={category} style={{ marginBottom: '30px' }}>
          {/* عنوان الفئة وعدد النباتات */}
          <h3 style={{ borderBottom: '2px solid #ccc', paddingBottom: '5px' }}>
            {category} Plants ({groupedPlants[category].length})
          </h3>
          
          <div className="plants-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px', marginTop: '15px' }}>
            {groupedPlants[category].map((plant) => (
              <div key={plant.id} className="plant-card" style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', textAlign: 'center' }}>
                <img src={plant.image} alt={plant.name} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '5px' }} />
                <h4>{plant.name}</h4>
                <p><strong>${plant.price}</strong></p>
                
                <button 
                  onClick={() => handleAddToCart(plant)}
                  disabled={isInCart(plant.id)}
                  style={{ 
                    padding: '10px 20px', 
                    backgroundColor: isInCart(plant.id) ? '#ccc' : '#28a745', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '5px',
                    cursor: isInCart(plant.id) ? 'not-allowed' : 'pointer'
                  }}
                >
                  {isInCart(plant.id) ? 'Added' : 'Add to Cart'}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
