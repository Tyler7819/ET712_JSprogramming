import Card from '../components/card';
import { fiction } from '../data/products';

function PageTwo({ onAddToCart }) {
  return (
    <div className="page">
      <h1>Fiction</h1>
      <div className="card-grid">
        {fiction.map((book) => (
          <Card key={book.id} book={book} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
}

export default PageTwo;