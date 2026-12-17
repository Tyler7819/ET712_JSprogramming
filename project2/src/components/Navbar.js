import { Link } from 'react-router-dom';

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      {/* Link changes the URL and React Router renders the matching Route. */}
      <Link to="/" className="logo">The Curious Shelf</Link>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/fiction">Fiction</Link></li>
        <li><Link to="/mystery">Mystery</Link></li>
        <li><Link to="/fantasy">Fantasy</Link></li>
        <li><Link to="/cart">Go to Cart ({cartCount})</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;