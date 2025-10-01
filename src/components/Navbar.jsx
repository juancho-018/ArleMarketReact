// src/components/Navbar.jsx
import React, { useState } from "react";
import { CiSearch, CiUser, CiShoppingCart } from "react-icons/ci";
import { Link } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import logo from "/logprin.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto flex justify-between items-center px-4 py-3">
        {/* LOGO - Organizado en el centro visualmente */}
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="MarketPlace Logo" className="h-10 w-auto" />

        </Link>

        {/* MENÚ DESKTOP */}
        <div className="hidden md:flex gap-6 items-center">
          <Link to="/" className="hover:text-red-500 transition">Home</Link>
          <Link to="/checkout" className="hover:text-red-500 transition">Checkout</Link>
          <Link to="/login" className="hover:text-red-500 transition">Iniciar Sesión</Link>
          <Link to="/register" className="hover:text-red-500 transition">Registrarse</Link>
          <Link to="/favorites" className="hover:text-red-500 transition">Favoritos</Link> {/* Añadido */}
        </div>

        {/* ICONOS DESKTOP */}
        <div className="flex items-center gap-4">
          <Link to="/profile">
            <CiUser size={28} className="cursor-pointer hover:text-red-500 transition" />
          </Link>
          <Link to="/cart">
            <CiShoppingCart size={28} className="cursor-pointer hover:text-red-500 transition" />
          </Link>
        </div>

        {/* BOTÓN MENÚ MÓVIL */}
        <button className="md:hidden" onClick={toggleMenu}>
          <FaBars size={24} className="text-gray-800" />
        </button>

        {/* MENÚ MÓVIL */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 right-4 bg-white shadow-lg rounded-lg p-4 w-48 z-50">
            <Link
              to="/"
              className="block py-2 hover:text-red-500 transition"
              onClick={toggleMenu}
            >
              Home
            </Link>
            <Link
              to="/checkout"
              className="block py-2 hover:text-red-500 transition"
              onClick={toggleMenu}
            >
              Checkout
            </Link>
            <Link
              to="/login"
              className="block py-2 hover:text-red-500 transition"
              onClick={toggleMenu}
            >
              Iniciar Sesión
            </Link>
            <Link
              to="/register"
              className="block py-2 hover:text-red-500 transition"
              onClick={toggleMenu}
            >
              Registrarse
            </Link>
            <Link
              to="/favorites"
              className="block py-2 hover:text-red-500 transition"
              onClick={toggleMenu}
            >
              Favoritos
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;