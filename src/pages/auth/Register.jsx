import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [user, setUser] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Guardar usuario en localStorage
    localStorage.setItem("user", JSON.stringify(user));
    alert("Registro exitoso ✅");

    navigate("/login");
  };

  return (
    <div className="mt-28 max-w-md mx-auto bg-white shadow-lg p-6 rounded-lg">
      <h1 className="text-2xl font-bold mb-4 text-center">Registrar</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Nombre"
          value={user.name}
          onChange={(e) => setUser({ ...user, name: e.target.value })}
          required
          className="w-full border p-2 rounded"
        />
        <input
          type="email"
          placeholder="Correo"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          required
          className="w-full border p-2 rounded"
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
          required
          className="w-full border p-2 rounded"
        />
        <button
          type="submit"
          className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
        >
          Registrar
        </button>
      </form>
    </div>
  );
};

export default Register;
