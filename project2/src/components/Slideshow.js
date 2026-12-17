import { useState, useEffect } from 'react';

// This helper builds a placeholder image URL from a background color and text.
const banner = (bg, text) =>
  `https://placehold.co/1200x400/${bg}/ffffff?text=${encodeURIComponent(text)}`;

// Each object stores the image URL and accessible description for one slide.
const slides = [
  { id: 1, image: banner('6a1b9a', 'New Arrivals'), alt: 'New arrivals banner' },
  { id: 2, image: banner('111111', 'Staff Picks'), alt: 'Staff picks banner' },
  { id: 3, image: banner('6a1b9a', 'Timeless Fiction'), alt: 'Fiction banner' },
  { id: 4, image: banner('111111', 'Mystery Nights'), alt: 'Mystery banner' },
  { id: 5, image: banner('6a1b9a', 'Worlds Beyond'), alt: 'Fantasy and sci-fi banner' },
];

function Slideshow() {
  // current stores the zero-based index of the slide being displayed.
  const [current, setCurrent] = useState(0);

  // Modulo wrapping moves from the last slide back to the first, and vice versa.
  const goNext = () => setCurrent((prev) => (prev + 1) % slides.length);
  const goPrev = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  useEffect(() => {
    // setInterval changes slides automatically every five seconds.
    const timer = setInterval(goNext, 5000);
    // Cleanup prevents the interval from continuing after unmounting.
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="slideshow">
      <img src={slides[current].image} alt={slides[current].alt} />

      <button className="slide-btn slide-prev" onClick={goPrev}>
        &#10094;
      </button>
      <button className="slide-btn slide-next" onClick={goNext}>
        &#10095;
      </button>

      <div className="slide-dots">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            className={index === current ? 'dot active' : 'dot'}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default Slideshow;