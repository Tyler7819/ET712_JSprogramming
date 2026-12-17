import { Link } from 'react-router-dom';

// One shared tax constant keeps the calculation and label consistent.
const TAX_RATE = 0.0816; // New York sales tax

function Cart({ cart, onUpdateQuantity, onRemove }) {
  // STEP 1: reduce totals the cart in a single pass instead of mutating it.
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  if (cart.length === 0) {
    // STEP 2: An empty cart gets a separate friendly page and shopping link.
    return (
      <div className="page">
        <h1>Your Cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/">Keep shopping</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Your Cart</h1>

      <div className="cart-items">
        {/* STEP 3: map creates one cart row for every item in the cart array. */}
        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.title} />
            <div className="cart-info">
              <h3>{item.title}</h3>
              <p>{item.author}</p>
              <p>${item.price.toFixed(2)} each</p>
            </div>
            <select
              value={item.quantity}
              onChange={(e) => onUpdateQuantity(item.id, Number(e.target.value))}
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
            <p className="line-total">
              ${(item.price * item.quantity).toFixed(2)}
            </p>
            <button onClick={() => onRemove(item.id)}>Remove</button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        {/* STEP 4: Calculate and display all final money values with two decimals. */}
        <p>Subtotal: <span>${subtotal.toFixed(2)}</span></p>
        <p>NY Sales Tax (8.16%): <span>${tax.toFixed(2)}</span></p>
        <p className="total">Total: <span>${total.toFixed(2)}</span></p>
      </div>
    </div>
  );
}

export default Cart;