import React, { useEffect, useState } from "react";

const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
  });

  // Cargar productos de localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(saved);
  }, []);

  // Guardar cambios en localStorage
  const saveProducts = (newProducts) => {
    setProducts(newProducts);
    localStorage.setItem("products", JSON.stringify(newProducts));
  };

  // Manejo del formulario
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Añadir producto
  const handleAdd = () => {
    if (!formData.name || !formData.price) return alert("Completa todos los campos");

    const newProducts = [...products, { ...formData, id: Date.now() }];
    saveProducts(newProducts);

    setFormData({ name: "", price: "", category: "", image: "" });
  };

  // Editar producto
  const handleEdit = (index) => {
    setEditingIndex(index);
    setFormData(products[index]);
  };

  const handleUpdate = () => {
    const updated = [...products];
    updated[editingIndex] = { ...formData };
    saveProducts(updated);

    setEditingIndex(null);
    setFormData({ name: "", price: "", category: "", image: "" });
  };

  // Eliminar producto
  const handleDelete = (index) => {
    const updated = products.filter((_, i) => i !== index);
    saveProducts(updated);
  };

  return (
    <div className="bg-gray-50 p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Gestión de Productos</h2>

      {/* FORMULARIO */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <input
          type="text"
          name="name"
          placeholder="Nombre del producto"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="number"
          name="price"
          placeholder="Precio"
          value={formData.price}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="text"
          name="category"
          placeholder="Categoría"
          value={formData.category}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="text"
          name="image"
          placeholder="URL de la imagen"
          value={formData.image}
          onChange={handleChange}
          className="border p-2 rounded"
        />
      </div>

      {editingIndex !== null ? (
        <button
          onClick={handleUpdate}
          className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
        >
          ✏️ Actualizar Producto
        </button>
      ) : (
        <button
          onClick={handleAdd}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          ➕ Añadir Producto
        </button>
      )}

      {/* LISTA DE PRODUCTOS */}
      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-3">Productos Registrados</h3>
        <div className="space-y-3">
          {products.length > 0 ? (
            products.map((prod, index) => (
              <div
                key={prod.id}
                className="flex justify-between items-center border p-3 rounded"
              >
                <div className="flex items-center gap-4">
                  {prod.image && (
                    <img src={prod.image} alt={prod.name} className="w-12 h-12 object-cover rounded" />
                  )}
                  <div>
                    <p className="font-bold">{prod.name}</p>
                    <p className="text-gray-500">${prod.price}</p>
                    <p className="text-sm text-gray-400">{prod.category}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(index)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No hay productos registrados.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductManager;
