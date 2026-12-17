import { useState } from 'react';
import ModalWindow from './modalwindow';

function Card({ book, onAddToCart }) {
  // STEP 1: Receive one book and the shared add-to-cart function through props.
  // STEP 2: Keep quantity and modal visibility locally inside this card.
  const [quantity, setQuantity] = useState(1);
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      {/* STEP 3: Clicking the card changes showModal to true and opens the modal. */}
      <div className="card" onClick={() => setShowModal(true)}>
        {/* STEP 4: Display the book data passed into this component from the page. */}
        <img src={book.image} alt={book.title} />
        <h3>{book.title}</h3>
        <p className="author">{book.author}</p>
        <p className="price">${book.price.toFixed(2)}</p>
        <p className="description">{book.description}</p>

        {/* STEP 5: The controls stop the click event so they do not open the modal. */}
        <div className="card-controls" onClick={(e) => e.stopPropagation()}>
          <label>
            Qty:{' '}
            <select
              value={quantity}
              // STEP 6: Convert the selected string into a number for calculations.
              onChange={(e) => setQuantity(Number(e.target.value))}
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </label>

          {/* STEP 7: Send this book and selected quantity to App's cart state. */}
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