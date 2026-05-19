import './Product.css';

function Product({ title, price, inStock, rating }) {
  // Generate stars based on rating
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
    <div className="product-card">
      <h3>{title}</h3>
      <p className="price">${price.toFixed(2)}</p>
      <p className={inStock ? 'in-stock' : 'out-of-stock'}>
        {inStock ? '✓ In Stock' : '✗ Out of Stock'}
      </p>
      <p className="rating">
        {renderStars()} ({rating})
      </p>
    </div>
  );
}

export default Product;