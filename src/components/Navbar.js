import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="logo">
          MovieApp
        </Link>
        <Link to="/" className="nav-link">
          Accueil
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;