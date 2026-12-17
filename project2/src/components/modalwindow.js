function ModalWindow({ book, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        <h2>{book.title}</h2>
        <img src={book.image} alt={book.title} />
        <p className="modal-author">by {book.author}</p>
        <p>{book.description}</p>
        <p className="price">${book.price.toFixed(2)}</p>
      </div>
    </div>
  );
}

export default ModalWindow;