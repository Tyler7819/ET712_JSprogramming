import Card from '../components/card';
import { mystery } from '../data/products';

function PageTwo({ onAddToCart }) {
  return (
    <div className="page">
      <h1>Mystery</h1>
      <div className="card-grid">
        {/* Each key uniquely identifies a card during React list rendering. */}
        {mystery.map((book) => (
          <Card key={book.id} book={book} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
}

export default PageTwo;