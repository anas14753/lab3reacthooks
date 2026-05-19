import UserCard from './components/UserCard';
import Product from './components/Product';
import Card from './components/Card';
import BlogPost from './components/BlogPost';
import MovieList from './components/MovieList';
import ToggleButton from './components/ToggleButton';
import './App.css';

function App() {
  // Data for MovieList
  const movies = [
    { id: 1, title: "The Matrix", director: "Wachowski", year: 1999, rating: 4 },
    { id: 2, title: "Inception", director: "Nolan", year: 2010, rating: 5 },
    { id: 3, title: "The Dark Knight", director: "Nolan", year: 2008, rating: 5 },
    { id: 4, title: "Interstellar", director: "Nolan", year: 2014, rating: 5 }
  ];

  return (
    <div className="app">
      
      {/* Exercise 2.1: User Cards */}
      <section className="section">
        <h2> User Cards</h2>
        <div className="cards-container">
          <UserCard name="anas" email="anas@example.com" role="Developer" />
          <UserCard name="baba" email="baba@example.com" role="Designer" />
          <UserCard name="oma" email="lwalda@example.com" role="Manager" />
        </div>
      </section>

      {/* Exercise 2.2: Products */}
      <section className="section">
        <h2> Products</h2>
        <div className="cards-container">
          <Product title="Laptop" price={999} inStock={true} rating={4.5} />
          <Product title="Phone" price={333} inStock={false} rating={4} />
          <Product title="Headphones" price={99} inStock={true} rating={5} />
        </div>
      </section>

      {/* Exercise 2.3: Card with Children */}
      <section className="section">
        <h2> Card with Children</h2>
        <div className="cards-container">
          <Card title="Card 1">
            <p>This is the content inside Card 1</p>
            <button>Click me</button>
          </Card>
          
          <Card title="Card 2">
            <ul>
              <li>List item 1</li>
              <li>List item 2</li>
              <li>List item 3</li>
            </ul>
          </Card>
          
          <Card title="Card 3">
            <img src="https://via.placeholder.com/150" alt="placeholder" />
            <p>Card with image</p>
          </Card>
        </div>
      </section>

      <h1> Component Composition</h1>
      
      {/* Exercise 3.1: Blog Posts */}
      <section className="section">
        <h2> Blog Posts</h2>
        <BlogPost
          title="Learning React"
          author={{ name: "Alice", email: "alice@example.com", role: "Developer" }}
          content="Today I learned about React components and props. They make building UIs so much easier!"
          date="Jan 15, 2024"
        />
        <BlogPost
          title="React Tips"
          author={{ name: "Bob", email: "bob@example.com", role: "Designer" }}
          content="Here are my top 5 tips for working with React components and composition..."
          date="Jan 20, 2024"
        />
      </section>

      {/* Exercise 3.2: Movie List */}
      <section className="section">
        <h2> Movie List</h2>
        <MovieList movies={movies} />
      </section>

      {/* Exercise 3.3: Toggle Button Preview */}
      <section className="section">
        <h2> Toggle Button Preview</h2>
        <div className="cards-container">
          <ToggleButton />
          {/* Create another instance with different state by manually changing isVisible in ToggleButton.jsx */}
        </div>
      </section>
    </div>
  );
}

export default App;