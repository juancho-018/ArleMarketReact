// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/home/Home";
import Checkout from "./pages/home/Checkout";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Profile from "./pages/Profile";
import Cart from "./components/Cart";
import CartPage from "./pages/home/CartPage";
import SingleProduct from "./pages/home/SingleProduct";
import FavoritesPage from "./pages/home/FavoritesPage";
import Footer from "./components/Footer"; // Importa el Footer

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/product/:id" element={<SingleProduct />} />
        <Route path="/favorites" element={<FavoritesPage />} />
      </Routes>
      <Cart />
      <Footer /> {/* Añade el Footer aquí */}
    </>
  );
}

export default App;