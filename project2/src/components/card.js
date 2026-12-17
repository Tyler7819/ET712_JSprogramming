import { useState } from 'react';
import ModalWindow from './modalwindow';

function Card({ book, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="card" onClick={() => setShowModal(true)}>
        <img src={book.image} alt={book.title} />
        <h3>{book.title}</h3>
        <p className="author">{book.author}</p>
        <p className="price">${book.price.toFixed(2)}</p>
        <p className="description">{book.description}</p>

        <div className="card-controls" onClick={(e) => e.stopPropagation()}>
          <label>
            Qty:{' '}
            <select
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </label>

          <button onClick={() => onAddToCart(book, quantity)}>
            Add to Cart
          </button>
        </div>
      </div>

      {showModal && (
        <ModalWindow book={book} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}

export default Card;