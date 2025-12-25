import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBrain, faPhone } from '@fortawesome/free-solid-svg-icons';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = "text-gray-700 hover:text-emerald-600 transition";

  return (
    <nav className="fixed top-0 w-full bg-white shadow-md px-6 py-4 z-50">
      <div className="flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex items-center gap-4">
          <img
            src="/src/assets/logo.png"
            alt="Engaz Center logo"
            className="h-12 w-12 object-contain"
          />
          <div className="flex flex-col leading-tight">
            <h1 className="text-xl font-bold text-gray-600 flex items-center gap-2">
              <FontAwesomeIcon icon={faBrain} className="text-emerald-600" />
              Engaz Center
            </h1>
            <span className="text-sm text-gray-400">Mental Health Center</span>
          </div>
        </div>

        {/* Center: Desktop Menu */}
        <ul className="hidden md:flex gap-8 absolute left-1/2 -translate-x-1/2">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/services" className={linkClass}>Services</NavLink>
          <NavLink to="/team" className={linkClass}>Team</NavLink>
          <NavLink to="/tour" className={linkClass}>Tour</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
        </ul>

        {/* Right: Contact + Button */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2">
            <FontAwesomeIcon icon={faPhone} className="text-emerald-600" />
            <span className="text-gray-700">(123) 456-7890</span>
          </div>
          <button className="bg-emerald-600 hover:bg-emerald-700 hover:cursor-pointer text-white font-bold py-2 px-4 rounded">
            Get help now
          </button>
        </div>

        {/* Hamburger (Mobile) */}
        <button
          className="md:hidden text-3xl text-emerald-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="md:hidden mt-4 flex flex-col gap-4 border-t pt-4">
          <NavLink to="/" className={linkClass} onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/about" className={linkClass} onClick={() => setMenuOpen(false)}>About</NavLink>
          <NavLink to="/services" className={linkClass} onClick={() => setMenuOpen(false)}>Services</NavLink>
          <NavLink to="/team" className={linkClass} onClick={() => setMenuOpen(false)}>Team</NavLink>
          <NavLink to="/tour" className={linkClass} onClick={() => setMenuOpen(false)}>Tour</NavLink>
          <NavLink to="/contact" className={linkClass} onClick={() => setMenuOpen(false)}>Contact</NavLink>

          {/* Mobile-only contact section */}
          <div className="flex flex-col gap-2 pt-4 border-t">
            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faPhone} className="text-emerald-600" />
              <span className="text-gray-700">(123) 456-7890</span>
            </div>
            <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded">
              Get help now
            </button>
          </div>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
