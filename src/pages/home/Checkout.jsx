import React, { useState, useEffect } from "react";

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(storedCart);
  }, []);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="mt-28 container mx-auto px-4 max-w-4xl">
      <h1 className="text-2xl font-bold mb-6">Finalizar compra</h1>

      {/* Resumen productos */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Tu pedido</h2>
        {cartItems.length === 0 ? (
          <p className="text-gray-600">Tu carrito está vacío</p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {cartItems.map((item) => (
              <li key={item.id} className="flex justify-between items-center py-3">
                <div className="flex items-center gap-3">
                  <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded-md" />
                  <span className="font-medium">{item.title}</span>
                </div>
                <span className="font-semibold">${item.price * item.quantity}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="text-right mt-4 text-lg font-bold">
          Total: ${total.toFixed(2)}
        </div>
      </div>

      {/* Dirección */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Dirección de envío</h2>
        <input
          type="text"
          placeholder="Calle, número, ciudad"
          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:border-yellow-400 outline-none"
        />
      </div>

      {/* Pago */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Método de pago</h2>
        <select className="w-full border border-gray-300 rounded-md px-4 py-2 focus:border-yellow-400 outline-none">
          <option>Tarjeta de crédito</option>
          <option>Débito</option>
          <option>PayPal</option>
          <option>Contra entrega</option>
        </select>
      </div>

      {/* Botón confirmar */}
      <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 px-6 rounded-lg shadow-md transition">
        Confirmar compra
      </button>
    </div>
  );
};

export default Checkout;
