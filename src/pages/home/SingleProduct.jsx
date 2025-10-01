// src/pages/home/SingleProduct.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaHeart, FaRegHeart, FaShoppingCart } from "react-icons/fa";

const SingleProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch("/products.json");
        if (!res.ok) throw new Error("No se pudo cargar products.json");
        const data = await res.json();
        const found = data.find((item) => String(item.id) === id);
        setProduct(found || null);

        const favs = JSON.parse(localStorage.getItem("favorites")) || [];
        setIsFavorite(favs.some((f) => f.id === found?.id));
      } catch (error) {
        console.error("Error cargando producto:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const toggleFavorite = () => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    let updatedFavs;

    if (isFavorite) {
      updatedFavs = favs.filter((f) => f.id !== product.id);
    } else {
      updatedFavs = [...favs, product];
    }

    localStorage.setItem("favorites", JSON.stringify(updatedFavs));
    setIsFavorite(!isFavorite);
  };

  const addToCart = () => {
    if (!product) return;
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const index = cart.findIndex((item) => item.id === product.id);

    if (index >= 0) {
      cart[index].quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
    alert("✅ Producto agregado al carrito");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <p className="text-gray-500 text-lg">Cargando producto...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <p className="text-red-500 text-lg">Producto no encontrado</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex justify-center items-start pt-20 bg-gray-50">
      <div className="max-w-4xl w-full bg-white shadow-2xl rounded-xl p-6 border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Imagen del producto */}
          <div className="flex justify-center items-center">
            <img
              src={product.image}
              alt={product.name}
              className="w-full max-h-[400px] object-contain rounded-lg shadow-md"
            />
          </div>

          {/* Detalles del producto */}
          <div className="flex flex-col justify-between">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 mb-4">{product.name}</h1>
              <p className="text-gray-600 mb-3">{product.category}</p>
              <p className="text-4xl font-bold text-red-600 mb-6">${product.price}</p>
              <p className="text-gray-700 leading-relaxed mb-6">
                {product.description || "Este producto no tiene descripción detallada."}
              </p>
            </div>

            {/* Acciones */}
            <div className="space-y-4">
              <button
                onClick={addToCart}
                className="w-full flex items-center justify-center gap-3 py-3 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <FaShoppingCart className="text-lg" /> Agregar al carrito
              </button>
              <button
                onClick={toggleFavorite}
                className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg border transition-all duration-200 ${
                  isFavorite
                    ? "bg-red-600 text-white border-red-600"
                    : "bg-white text-red-600 border-red-600 hover:bg-red-600 hover:text-white"
                }`}
              >
                {isFavorite ? <FaHeart className="text-lg" /> : <FaRegHeart className="text-lg" />}
                <span>{isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;