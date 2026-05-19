import './ToggleButton.css';

function ToggleButton() {
  // Hardcoded for now - will be replaced with state in Chapter 2
  const isVisible = true; // Change to false to test hidden state
  
  return (
    <div className="toggle-container">
      <button className="toggle-btn">
        Click me!
      </button>
      
      <div className={`content-area ${isVisible ? 'visible' : 'hidden'}`}>
        {isVisible ? (
          <p className="visible-text">Content is VISIBLE</p>
        ) : (
          <p className="hidden-text">Content is HIDDEN</p>
        )}
      </div>
    </div>
  );
}

export default ToggleButton;