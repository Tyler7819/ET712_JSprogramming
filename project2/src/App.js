import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import PageOne from './pages/PageOne';
import PageTwo from './pages/PageTwo';
import PageThree from './pages/PageThree';
import Cart from './pages/Cart';
import './App.css';

function App() {
  // STEP 1: App owns the cart, so every child can share the same cart data.
  const [cart, setCart] = useState([]);

  const addToCart = (book, quantity) => {
    // STEP 2: Functional updates always use the newest version of the cart.
    setCart((prev) => {
      const existing = prev.find((item) => item.id === book.id);
      if (existing) {
        // STEP 3A: Existing books increase their quantity instead of duplicating rows.
        return prev.map((item) =>
          item.id === book.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      // STEP 3B: New books are copied into the cart with their selected quantity.
      return [...prev, { ...book, quantity }];
    });
  };

  const updateQuantity = (id, quantity) => {
    // STEP 4: The cart page updates only the item with the matching id.
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (id) => {
    // STEP 5: filter removes one item while keeping every other item.
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Reduce is used to calculate one total value from the entire cart array.
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    // STEP 6: BrowserRouter connects URL paths to React page components.
    <BrowserRouter>
      <Navbar cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fiction" element={<PageOne onAddToCart={addToCart} />} />
        <Route path="/mystery" element={<PageTwo onAddToCart={addToCart} />} />
        <Route path="/fantasy" element={<PageThree onAddToCart={addToCart} />} />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;