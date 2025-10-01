// src/components/Footer.jsx
import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-20 py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sección 1: Acerca de */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-red-400">MarketPlace</h3>
          <p className="text-gray-400 text-sm">
            Tu tienda en línea favorita para productos de calidad. Descubre lo mejor en moda y más.
          </p>
        </div>

        {/* Sección 2: Enlaces útiles */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-red-400">Enlaces</h3>
          <ul className="space-y-2">
            <li><a href="/" className="text-gray-400 hover:text-red-400 transition">Inicio</a></li>
            <li><a href="/checkout" className="text-gray-400 hover:text-red-400 transition">Checkout</a></li>
            <li><a href="/favorites" className="text-gray-400 hover:text-red-400 transition">Favoritos</a></li>
            <li><a href="/cart" className="text-gray-400 hover:text-red-400 transition">Carrito</a></li>
          </ul>
        </div>

        {/* Sección 3: Contacto */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-red-400">Contáctanos</h3>
          <p className="text-gray-400 text-sm flex items-center mb-2">
            <FaEnvelope className="mr-2" /> clothes@gmail.com
          </p>
          <p className="text-gray-400 text-sm">+57 3246648599</p>
        </div>

        {/* Sección 4: Redes sociales */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-red-400">Síguenos</h3>
          <div className="flex space-x-4">
            <a href="https://facebook.com" className="text-gray-400 hover:text-red-400 transition">
              <FaFacebookF size={20} />
            </a>
            <a href="https://twitter.com" className="text-gray-400 hover:text-red-400 transition">
              <FaTwitter size={20} />
            </a>
            <a href="https://instagram.com" className="text-gray-400 hover:text-red-400 transition">
              <FaInstagram size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Línea divisoria y derechos */}
      <div className="container mx-auto px-4 mt-8 border-t border-gray-800 pt-4">
        <p className="text-gray-500 text-sm text-center">
          © {new Date().getFullYear()} Clothes. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;