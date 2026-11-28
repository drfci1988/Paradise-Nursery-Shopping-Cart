import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

function CartItem({ setShowProductList }) { // استقبلنا دالة للرجوع للمنتجات
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const dispatch = useDispatch();

  const calculateTotalAmount = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const handleQuantityChange = (id, currentQuantity, change) => {
    const newQuantity = currentQuantity + change;
    if (newQuantity > 0) {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    } else {
      // لو الكمية بقت صفر، امسحي العنصر
      dispatch(removeItem(id));
    }
  };

  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };

  const handleCheckout = () => {
    alert('Coming Soon! Checkout functionality is under construction.');
  };

  // لو السلة فاضية، نظهر رسالة ونرجع لصفحة المنتجات
  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Your Cart is Empty</h2>
        <button onClick={() => setShowProductList(false)} style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '20px' }}>
          Continue Shopping
        </button>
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
            
            {/* إضافة كلاسات (classNames) مطلوبة */}
            <img className="cart-item-image" src={item.image} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '5px', marginRight: '20px' }} />
            
            <div style={{ flex: 1 }}>
              <h3 className="cart-item-name" style={{ margin: '0 0 5px 0' }}>{item.name}</h3>
              <p className="cart-item-price" style={{ margin: '0 0 10px 0', color: '#666' }}>Unit Price: ${item.price}</p>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button onClick={() => handleQuantityChange(item.id, item.quantity, -1)} style={{ padding: '5px 10px', cursor: 'pointer' }}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => handleQuantityChange(item.id, item.quantity, 1)} style={{ padding: '5px 10px', cursor: 'pointer' }}>+</button>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              {/* حساب السعر الإجمالي لكل عنصر (السعر × الكمية) */}
              <p style={{ fontWeight: 'bold', margin: '0 0 10px 0' }}>Total: ${(item.price * item.quantity).toFixed(2)}</p>
              <button onClick={() => handleRemove(item.id)} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '30px', textAlign: 'right', borderTop: '2px solid #333', paddingTop: '20px' }}>
        <h3>Total Amount: ${calculateTotalAmount()}</h3>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '15px' }}>
          
          {/* زر Continue Shopping يوديكي لصفحة المنتجات (setShowProductList(false)) */}
          <button onClick={() => setShowProductList(false)} style={{ padding: '10px 20px', cursor: 'pointer' }}>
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
