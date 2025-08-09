import React, { useEffect, useState } from 'react';
import './App.css';

export default function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/message')
      .then(res => res.json())
      .then(data => setMessage(data.message));
  }, []);

  return (
    <div className="app">
      <header>
        <h1>🚀 My Developer Landing Page</h1>
        <p>Freelance Web Developer | React | Node.js</p>
        <a href="https://upwork.com" target="_blank" rel="noreferrer" className="cta-btn">Hire Me</a>
      </header>
      <section className="content">
        <h2>What I Do</h2>
        <p>I build modern, fast, and responsive websites using React and Node.js.</p>
        <p className="backend-msg">{message}</p>
      </section>
      <footer>© {new Date().getFullYear()} My Portfolio</footer>
    </div>
  );
}
