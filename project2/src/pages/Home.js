import { Link } from 'react-router-dom';
import Slideshow from '../components/Slideshow';

// Category objects connect each card's label and description to a route.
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
    text: 'Cold cases, sharp detectives, and plots that keep you guessing..',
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
        <h1>The Curious Shelf</h1>
        <p>Browse our collection by category.</p>

        <div className="category-grid">
          {/* map turns data into reusable navigation cards. */}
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