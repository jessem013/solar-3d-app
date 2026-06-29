import logo from './logo.svg';
import { useState, useEffect } from 'react';
import './App.css';

function App() {

  // Set Variable for postcode use state
  const [postcode, setPostcode] = useState('')

  const handleSubmit = () => {
    fetch('http://localhost:5000/api/postcode', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ postcode: postcode })
    })
    .then(res => res.json())
    .then(data => console.log(data))
  }

  useEffect(() => {
    fetch('http://localhost:5000/health')
      .then(res => res.json())
      .then(data => console.log(data))
}, [])
  
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        Postcode: 
        <input name="Postcode" 
        value={postcode}
        onChange={(e) => setPostcode(e.target.value)}
        />
        <button onClick={handleSubmit}>
          Check Solar
        </button>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
