
import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between bg-[#152235] px-8 py-4 text-white">

      {/* Logo */}
      <img
        src="/images/logo.jpg"
        alt="Aakruthi Logo"
        className="h-16 w-32 object-contain"
      />

      {/* Navigation */}
      <div className="hidden gap-8 lg:flex">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/features">Features</Link>
        <Link to="/home-view">Home View</Link>
        <Link to="/contact">Contact</Link>
      </div>

      {/* Enquire Button */}
      <Link
        to="/contact"
        className="hidden bg-[#c9a34e] px-6 py-3 text-[#152235] lg:block"
      >
        Enquire Now →
      </Link>

      {/* Mobile Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-2xl lg:hidden"
      >
        ☰
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute left-0 top-20 flex w-full flex-col gap-4 bg-[#152235] p-6 lg:hidden">
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
          <Link to="/features" onClick={() => setIsOpen(false)}>Features</Link>
          <Link to="/home-view" onClick={() => setIsOpen(false)}>Home View</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
        </div>
      )}

    </nav>
  );
}

export default Navbar;
