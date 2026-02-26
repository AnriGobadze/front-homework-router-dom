import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';

const Placeholder = ({ name }) => <div className="text-center mt-20 text-2xl text-gray-400">{name} Page Coming Soon</div>;

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#f5f7fc] font-sans pb-20">
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<Placeholder name="About" />} />
          <Route path="/how-it-works" element={<Placeholder name="How it Works" />} />
          <Route path="/services" element={<Placeholder name="Services" />} />
        </Routes>
      </div>
      
    </Router>
  );
}

export default App;