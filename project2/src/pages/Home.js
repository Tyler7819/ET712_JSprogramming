import { Link } from 'react-router-dom';
import Slideshow from '../components/Slideshow';

const categories = [
  {
    id: 1,
    title: 'Fiction',
    path: '/fiction',
    text: 'Classic and modern novels that stay with you.',
  },
  {
    id: 2,
    title: 'Mystery & Thriller',
    path: '/mystery',
    text: 'Whodunits, detectives, and edge-of-your-seat suspense.',
  },
  {
    id: 3,
    title: 'Fantasy & Sci-Fi',
    path: '/fantasy',
    text: 'Dragons, dystopias, and distant galaxies.',
  },
];

function Home() {
  return (
    <div>
      <Slideshow />

      <div className="page">
        <h1>Welcome to the Bookstore</h1>
        <p>Browse our collection by category.</p>

        <div className="category-grid">
          {categories.map((cat) => (
            <Link to={cat.path} className="category-card" key={cat.id}>
              <h2>{cat.title}</h2>
              <p>{cat.text}</p>
              <span>Shop now &rarr;</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;