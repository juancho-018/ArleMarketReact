import React, { useState } from "react";
import ProductManager from "../components/ProductManager";

const Profile = () => {
  const [user] = useState({
    name: "Camilo Meneses",
    email: "camilo@example.com",
    role: "admin", // user o admin
    avatar: "https://ui-avatars.com/api/?name=Camilo+Meneses&background=FF0000&color=fff",
  });

  return (
    <div className="pt-20 px-6">
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg p-6">
        {/* PERFIL */}
        <div className="flex items-center gap-6 border-b pb-6">
          <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-full border" />
          <div>
            <h2 className="text-2xl font-bold">{user.name}</h2>
            <p className="text-gray-600">{user.email}</p>
            <span className="text-sm px-3 py-1 bg-red-100 text-red-600 rounded-md">
              {user.role === "admin" ? "Administrador" : "Cliente"}
            </span>
          </div>
        </div>

        {/* OPCIONES */}
        <div className="mt-6 space-y-3">
          <button className="w-full text-left py-2 px-4 rounded hover:bg-gray-100">
            Historial de Compras
          </button>
          <button className="w-full text-left py-2 px-4 rounded hover:bg-gray-100">
            Actualizar Datos
          </button>
          <button className="w-full text-left py-2 px-4 rounded hover:bg-gray-100">
            Cerrar Sesión
          </button>
        </div>

        {/* SOLO ADMIN */}
        {user.role === "admin" && (
          <div className="mt-10 border-t pt-6">
            <ProductManager />
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
