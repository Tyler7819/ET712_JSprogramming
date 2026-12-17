import Card from '../components/card';
import { fantasy } from '../data/products';

function PageThree({ onAddToCart }) {
  return (
    <div className="page">
      <h1>Fantasy</h1>
      <div className="card-grid">
        {/* The page passes cart behavior down to each Card through props. */}
        {fantasy.map((book) => (
          <Card key={book.id} book={book} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
}

export default PageThree;