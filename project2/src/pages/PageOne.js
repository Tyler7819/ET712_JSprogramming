import Card from '../components/card';
import { fiction } from '../data/products';

function PageOne({ onAddToCart }) {
  return (
    <div className="page">
      <h1>Fiction</h1>
      <div className="card-grid">
        {/* map renders one Card component for every product in the category array. */}
        {fiction.map((book) => (
          <Card key={book.id} book={book} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
}

export default PageOne;