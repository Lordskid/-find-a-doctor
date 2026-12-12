"use client";
import { useState } from "react";
export default function Navbar() {
const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="relative w-full bg-white border-b border-gray-100">
      {menuOpen && (
  <nav className="absolute top-full left-0 w-full bg-white shadow-lg md:hidden z-50">
    <div className="flex flex-col gap-5 p-6">
      <a href="#home" onClick={() => setMenuOpen(false)}>
        Home
      </a>
      <a href="#how-it-works" onClick={() => setMenuOpen(false)}>
        How It Works
      </a>
      <a href="#about" onClick={() => setMenuOpen(false)}>
        About Us
      </a>
      <a href="#contact" onClick={() => setMenuOpen(false)}>
        Contact
      </a>
    </div>
  </nav>
)}
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <span className="text-4xl font-bold text-teal-500">+</span>

          <div>
            <h1 className="text-2xl font-bold text-blue-950">
              Lordskid
            </h1>
            <p className="text-xs text-blue-900 -mt-1">
              Find a Doctor
            </p>
          </div>
        </a>
        <button
  onClick={() => setMenuOpen(!menuOpen)}
  className="md:hidden text-2xl text-blue-950"
  aria-label="Toggle navigation menu"
  aria-expanded={menuOpen}
>
  {menuOpen ? "✕" : "☰"}
</button>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          <a href="/" className="text-blue-950 font-semibold hover:text-teal-500">
            Home
          </a>

          <a href="#how-it-works" className="text-gray-600 hover:text-teal-500">
            How It Works
          </a>

          <a href="#about" className="text-gray-600 hover:text-teal-500">
            About Us
          </a>

          <a href="#contact" className="text-gray-600 hover:text-teal-500">
            Contact
          </a>
        </nav>

        {/* Profile */}
        <div className="hidden md:flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-900 text-white flex items-center justify-center font-semibold">
            AO
          </div>
        </div>

      </div>
      
    </header>
  );
}