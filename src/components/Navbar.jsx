import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { LightningIcon } from './Icons';

const Navbar = () => {
  const navLinkStyles = ({ isActive }) =>
    `text-[15px] transition-colors ${
      isActive ? 'text-gray-900 font-bold' : 'text-[#9ca3af] font-medium hover:text-gray-600'
    }`;

  return (
    <nav className="flex items-center justify-between px-8 py-8 w-full max-w-[1400px] mx-auto">
      <Link to="/" className="flex items-center gap-2">
        <div className="bg-[#0f0f11] text-white p-1.5 rounded-[10px] flex items-center justify-center">
          <LightningIcon />
        </div>
        <span className="font-bold text-[22px] tracking-tight text-gray-900">FasterUI</span>
      </Link>

      <div className="hidden md:flex items-center gap-10 bg-white/90 backdrop-blur-sm px-10 py-3.5 rounded-2xl shadow-sm">
        <NavLink to="/" className={navLinkStyles}>Home</NavLink>
        <NavLink to="/about" className={navLinkStyles}>About</NavLink>
        <NavLink to="/how-it-works" className={navLinkStyles}>How it Works</NavLink>
        <NavLink to="/services" className={navLinkStyles}>Services</NavLink>
      </div>

      <div className="flex items-center gap-6">
        <button className="text-[#a0a4ab] text-[15px] font-medium hover:text-gray-800 transition-colors">Sign In</button>
        <button className="bg-[#564bf5] hover:bg-[#493eeb] text-white text-[15px] font-medium px-7 py-2.5 rounded-[12px] transition-all">Sign Up</button>
      </div>
    </nav>
  );
};

export default Navbar;