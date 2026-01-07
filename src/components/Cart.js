import React from 'react';
import './Cart.css';

function Cart({ selectedActivities, activities, onRemoveActivity, onClearCart }) {
  const selectedItems = activities.filter(activity => 
    selectedActivities.includes(activity.id)
  );

  const totalPrice = selectedItems.reduce((sum, activity) => {
    if (activity.price === 'Free') return sum;
    const price = parseFloat(activity.price.replace('€', '').replace(',', '.').trim());
    return sum + (isNaN(price) ? 0 : price);
  }, 0);

  return (
    <aside className="cart">
      <div className="cart-container">
        <h3 className="cart-title">🛒 Your Itinerary</h3>
        {selectedItems.length === 0 ? (
          <div className="cart-empty">
            <p>You haven't selected any activities yet.</p>
            <p className="cart-hint">Click on activities to add them to your itinerary</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {selectedItems.map((activity) => (
                <div key={activity.id} className="cart-item">
                  <img 
                    src={activity.image} 
                    alt={activity.name}
                    className="cart-item-image"
                  />
                  <div className="cart-item-info">
                    <h4 className="cart-item-name">{activity.name}</h4>
                    <p className="cart-item-price">{activity.price}</p>
                  </div>
                  <button 
                    className="cart-remove-btn"
                    onClick={() => onRemoveActivity(activity.id)}
                    aria-label="Remove activity"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            <div className="cart-footer">
              <div className="cart-total">
                <span className="cart-total-label">Total:</span>
                <span className="cart-total-price">{totalPrice.toFixed(2)}€</span>
              </div>
              <button 
                className="cart-clear-btn"
                onClick={onClearCart}
              >
                Clear All
              </button>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}

export default Cart;

