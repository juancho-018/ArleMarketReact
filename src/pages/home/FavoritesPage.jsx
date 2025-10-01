// src/pages/home/FavoritesPage.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaTrash } from "react-icons/fa";
import { motion } from "framer-motion"; // Importación mantenida

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(storedFavorites);
  }, []);

  const removeFavorite = (id) => {
    const updatedFavorites = favorites.filter((item) => item.id !== id);
    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  if (favorites.length === 0) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-gray-50 to-white">
        <div className="text-center p-6 bg-white/80 backdrop-blur-md rounded-xl shadow-xl">
          <p className="text-gray-700 text-xl font-semibold mb-4">No tienes productos favoritos aún.</p>
        </div>
      </div>
    );
  }

  // Animaciones
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
    }),
  };

  return (
    <div className="min-h-screen flex justify-center items-start pt-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-6xl w-full px-4">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center tracking-tight">
          Tus Favoritos
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((item, index) => (
            <motion.div
              key={item.id}
              custom={index}
              initial="hidden"
              animate="visible"
              variants={cardVariants}
              className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <Link to={`/product/${item.id}`}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover rounded-lg mb-3"
                />
                <h3 className="text-lg font-bold text-gray-900 mb-1">{item.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{item.category}</p>
                <p className="text-xl font-semibold text-red-600">${item.price}</p>
              </Link>
              <button
                onClick={() => removeFavorite(item.id)}
                className="mt-3 flex items-center gap-2 text-red-600 hover:text-red-800 font-medium transition-all duration-200"
              >
                <FaTrash className="text-lg" /> Eliminar
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FavoritesPage;