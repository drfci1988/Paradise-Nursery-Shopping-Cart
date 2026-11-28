import React from 'react';
import './App.css'; // ربط ملف التنسيق اللي عملناه في السؤال اللي فات

function App() {
  return (
    <div className="landing-page">
      <h1>Paradise Nursery</h1>
      <p>Your one-stop shop for beautiful and healthy plants.</p>
      <button className="get-started-btn" onClick={() => alert('Welcome to Paradise Nursery!')}>
        Get Started
      </button>
    </div>
  );
}

export default App;
