import { useState } from "react";

function App() {

const [count, setCount] = useState(0);

return (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: '#f0f0f0', fontFamily: 'Arial, sans-serif' }}>
    <h2 style={{ color: '#333', fontSize: '2.5rem', marginBottom: '20px', textAlign: 'center' }}>Counter SPA</h2>
    <p style={{ fontSize: '2rem', marginBottom: '30px', color: '#555' }}>Count: {count}</p>
    <div>
      <button
        onClick={() => setCount(count + 1)}
        style={{
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          padding: '15px 30px',
          margin: '0 15px',
          fontSize: '1.2rem',
          cursor: 'pointer',
          borderRadius: '8px',
          transition: 'all 0.3s ease',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
        }}
        onMouseOver={(e) => {
          e.target.style.backgroundColor = '#45a049';
          e.target.style.transform = 'scale(1.05)';
        }}
        onMouseOut={(e) => {
          e.target.style.backgroundColor = '#4CAF50';
          e.target.style.transform = 'scale(1)';
        }}
      >
        +
      </button>
      <button
        onClick={() => setCount(count - 1)}
        style={{
          backgroundColor: '#f44336',
          color: 'white',
          border: 'none',
          padding: '15px 30px',
          margin: '0 15px',
          fontSize: '1.2rem',
          cursor: 'pointer',
          borderRadius: '8px',
          transition: 'all 0.3s ease',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
        }}
        onMouseOver={(e) => {
          e.target.style.backgroundColor = '#da190b';
          e.target.style.transform = 'scale(1.05)';
        }}
        onMouseOut={(e) => {
          e.target.style.backgroundColor = '#f44336';
          e.target.style.transform = 'scale(1)';
        }}
      >
        -
      </button>
    </div>
  </div>
);
}

export default App;
