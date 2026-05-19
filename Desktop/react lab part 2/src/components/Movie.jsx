import './Movie.css';

function Movie({ title, director, year, rating }) {
  const renderStars = () => {
    const fullStars = Math.floor(rating);
    const stars = [];
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push('★');
      } else {
        stars.push('☆');
      }
    }
    
    return stars.join('');
  };

  return (
    <div className="movie-card">
      <h3>{title}</h3>
      <p><strong>Director:</strong> {director}</p>
      <p><strong>Year:</strong> {year}</p>
      <p className="movie-rating">{renderStars()} ({rating}/5)</p>
    </div>
  );
}

export default Movie;