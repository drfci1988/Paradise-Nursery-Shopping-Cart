import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

function CartItem() {
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const dispatch = useDispatch();

  // حساب التكلفة الإجمالية لجميع العناصر
  const calculateTotalAmount = () => {
    return cartItems.reduce((total, item) => total + item.totalPrice, 0).toFixed(2);
  };

  // دالة للتعامل مع تغيير الكمية (زيادة أو نقصان)
  const handleQuantityChange = (id, currentQuantity, change) => {
    const newQuantity = currentQuantity + change;
    if (newQuantity > 0) {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  // دالة لحذف عنصر
  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };

  // دالة إتمام الشراء (وهمية)
  const handleCheckout = () => {
    alert('Coming Soon! Checkout functionality is under construction.');
  };

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Your Cart is Empty</h2>
        <p>Add some beautiful plants to your cart!</p>
      </div>
    );
  }

  return (
    <div className="cart-container" style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Your Shopping Cart</h2>
      <p>Total Items: {totalQuantity}</p>

      <div className="cart-items-list">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item" style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid #ccc', padding: '15px 0' }}>
            
            {/* صورة المنتج */}
            <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '5px', marginRight: '20px' }} />
            
            {/* تفاصيل المنتج */}
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: '0 0 5px 0' }}>{item.name}</h3>
              <p style={{ margin: '0 0 10px 0', color: '#666' }}>Unit Price: ${item.price}</p>
              
              {/* التحكم بالكمية */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button onClick={() => handleQuantityChange(item.id, item.quantity, -1)} style={{ padding: '5px 10px', cursor: 'pointer' }}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => handleQuantityChange(item.id, item.quantity, 1)} style={{ padding: '5px 10px', cursor: 'pointer' }}>+</button>
              </div>
            </div>

            {/* السعر الإجمالي للعنصر وزر الحذف */}
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontWeight: 'bold', margin: '0 0 10px 0' }}>Total: ${item.totalPrice}</p>
              <button onClick={() => handleRemove(item.id)} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* الملخص وإتمام الشراء */}
      <div style={{ marginTop: '30px', textAlign: 'right', borderTop: '2px solid #333', paddingTop: '20px' }}>
        <h3>Total Amount: ${calculateTotalAmount()}</h3>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '15px' }}>
          <button onClick={() => alert('Continue shopping!')} style={{ padding: '10px 20px', cursor: 'pointer' }}>
            Continue Shopping
          </button>
          <button onClick={handleCheckout} style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
