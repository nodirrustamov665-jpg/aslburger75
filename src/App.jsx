import "./App.css";
import { Routes, Route, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import Savat from "./Savat";
import Taomlar from "./taomlar";
import About from "./about";
import Ichimliklar from "./ichimliklar";
import BoshSahifa from "./boshSahifa";

function App() {
  const [cart, setCart] = useState(() => {
    try {
      const eski = JSON.parse(localStorage.getItem("aslBurgerCart"));
      if (!Array.isArray(eski)) return [];

      return eski.map(t => ({
        nomi: t.nomi ?? t.name,
        narxi: Number(String(t.narxi ?? t.price ?? 0).replace(/\D/g, "")),
        rasm: t.rasm ?? t.image,
        quantity: t.quantity ?? 1
      })).filter(t => t.nomi && t.quantity > 0);
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem("aslBurgerCart", JSON.stringify(cart));
    } catch (e) {
      console.error("Savatni saqlashda xatolik:", e);
    }
  }, [cart]);

  const addToCart = product => {
    const yangi = {
      nomi: product.nomi,
      narxi: Number(String(product.narxi).replace(/\D/g, "")),
      rasm: product.rasm,
      quantity: 1
    };

    setCart(old => {
      const bor = old.find(t => t.nomi === yangi.nomi);
      if (bor) {
        return old.map(t =>
          t.nomi === yangi.nomi
            ? { ...t, quantity: t.quantity + 1 }
            : t
        );
      }
      return [...old, yangi];
    });
    setCartOpen(true);
  };

  const soni = cart.reduce((s, t) => s + t.quantity, 0);

  return (
    <>
      <div className="header">
        <div className="navbar">
          <NavLink to="/">
            <img src={`${import.meta.env.BASE_URL}images2.png`} alt="ASL BURGER" />
          </NavLink>
          <h1>ASL <span>BURGER</span></h1>
          <NavLink to="/">Bosh Sahifa</NavLink>
          <NavLink to="/taomlar">Taomlar</NavLink>
          <NavLink to="/ichimliklar">Ichimliklar</NavLink>
          <NavLink to="/about">Biz Haqimizda</NavLink>
          <button className="cartButton" onClick={() => setCartOpen(true)}>
            🛒 Savat ({soni})
          </button>
        </div>
      </div>

      <Routes>
        <Route path="/" element={<BoshSahifa />} />
        <Route path="/taomlar" element={<Taomlar addToCart={addToCart} />} />
        <Route path="/ichimliklar" element={<Ichimliklar addToCart={addToCart} />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <Savat cart={cart} setCart={setCart}
        cartOpen={cartOpen} setCartOpen={setCartOpen} />
    </>
  );
}

export default App;