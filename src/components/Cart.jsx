// src/components/FloatingCart.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CiShoppingCart } from "react-icons/ci";

const FloatingCart = () => {
  const [cart, setCart] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);

    const updateCart = () => {
      const newCart = JSON.parse(localStorage.getItem("cart")) || [];
      setCart(newCart);
      if (newCart.length > 0 && !isOpen) setIsOpen(true); // Abre automáticamente al agregar
    };

    window.addEventListener("cartUpdated", updateCart);
    return () => window.removeEventListener("cartUpdated", updateCart);
  }, [isOpen]);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Tu carrito está vacío.");
      return;
    }
    navigate("/checkout");
  };

  const toggleCart = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Icono del carrito */}
      <button
        onClick={toggleCart}
        className="relative bg-red-600 text-white p-3 rounded-full shadow-lg hover:bg-red-700 transition-all duration-300 focus:outline-none"
      >
        <CiShoppingCart size={24} />
        {cart.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-yellow-400 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
            {cart.length}
          </span>
        )}
      </button>

      {/* Panel flotante */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-80 bg-white rounded-xl shadow-2xl p-4 border border-gray-200 transform transition-all duration-300 ease-in-out animate-slide-up">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              🛒 Tu Carrito
            </h2>
            <button
              onClick={toggleCart}
              className="text-gray-500 hover:text-gray-700 transition"
            >
              ✕
            </button>
          </div>

          {cart.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-4">
              Tu carrito está vacío
            </p>
          ) : (
            <>
              <ul className="max-h-48 overflow-y-auto mb-3 space-y-2 pr-1">
                {cart.map((item) => (
                  <li
                    key={item.id}
                    className="flex justify-between items-center py-2 px-2 bg-gray-50 rounded-lg shadow-sm hover:bg-gray-100 transition"
                  >
                    <span className="text-sm font-medium text-gray-700">
                      {item.title} <span className="text-gray-500">x{item.quantity}</span>
                    </span>
                    <span className="font-semibold text-gray-800">
                      ${item.price * item.quantity}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="border-t pt-3">
                <p className="flex justify-between font-semibold text-gray-800 mb-3">
                  <span>Total:</span>
                  <span className="text-red-600">${total}</span>
                </p>
                <button
                  onClick={handleCheckout}
                  className="w-full py-2 bg-gradient-to-r from-red-500 to-red-600 text-white font-bold rounded-lg shadow-md hover:from-red-600 hover:to-red-700 transition-all duration-300"
                >
                  Comprar ahora
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

// Animación personalizada
const styles = `
  @keyframes slide-up {
    from { transform: translateY(20px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
  .animate-slide-up {
    animation: slide-up 0.3s ease-out;
  }
`;

const styleSheet = document.createElement("style");
styleSheet.textContent = styles;
document.head.appendChild(styleSheet);

export default FloatingCart;