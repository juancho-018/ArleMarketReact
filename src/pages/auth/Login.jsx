import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (
      savedUser &&
      savedUser.email === credentials.email &&
      savedUser.password === credentials.password
    ) {
      localStorage.setItem("loggedIn", "true");
      alert("Inicio de sesión exitoso ✅");
      navigate("/profile");
    } else {
      alert("Credenciales incorrectas ❌");
    }
  };

  return (
    <div className="mt-28 max-w-md mx-auto bg-white shadow-lg p-6 rounded-lg">
      <h1 className="text-2xl font-bold mb-4 text-center">Iniciar Sesión</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          placeholder="Correo"
          value={credentials.email}
          onChange={(e) =>
            setCredentials({ ...credentials, email: e.target.value })
          }
          required
          className="w-full border p-2 rounded"
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={credentials.password}
          onChange={(e) =>
            setCredentials({ ...credentials, password: e.target.value })
          }
          required
          className="w-full border p-2 rounded"
        />
        <button
          type="submit"
          className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
        >
          Ingresar
        </button>
      </form>
    </div>
  );
};

export default Login;
