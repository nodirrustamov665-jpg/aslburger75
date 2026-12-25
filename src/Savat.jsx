import { useEffect, useState } from "react";
import "./Savat.css";

function Savat({ cart, setCart, cartOpen, setCartOpen }) {
  const [forma, setForma] = useState(false);
  const [saqlandi, setSaqlandi] = useState(false);
  const [yuborilmoqda, setYuborilmoqda] = useState(false);
  const [xato, setXato] = useState("");
  const [ism, setIsm] = useState("");
  const [telefon, setTelefon] = useState("");
  const [kocha, setKocha] = useState("");
  const [uy, setUy] = useState("");
  const [xonadon, setXonadon] = useState("");

  const narx = n => Number(n).toLocaleString("uz-UZ") + " so‘m";
  const jami = cart.reduce((s, t) => s + Number(t.narxi) * t.quantity, 0);
  const soni = cart.reduce((s, t) => s + t.quantity, 0);
  const rasmManzil = rasm =>
    `${import.meta.env.BASE_URL}${(rasm || "").replace(/^\/+/, "")}`;

  const yopish = () => {
    if (yuborilmoqda) return;
    setCartOpen(false);
    setForma(false);
    setSaqlandi(false);
    setXato("");
  };

  useEffect(() => {
    if (!cartOpen) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = e => {
      if (e.key === "Escape" && !yuborilmoqda) {
        setCartOpen(false);
        setForma(false);
        setSaqlandi(false);
        setXato("");
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = old;
      window.removeEventListener("keydown", key);
    };
  }, [cartOpen, setCartOpen, yuborilmoqda]);

  const ozgartir = (nomi, n) => {
    setCart(old => old.map(t =>
      t.nomi === nomi ? { ...t, quantity: t.quantity + n } : t
    ).filter(t => t.quantity > 0));
  };

  const ochir = nomi => {
    setCart(old => old.filter(t => t.nomi !== nomi));
  };

  const tasdiqlash = async e => {
    e.preventDefault();
    if (yuborilmoqda || !cart.length) return;
    setXato("");
    setYuborilmoqda(true);
    try {
      const javob = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ism, telefon, kocha, uy, xonadon,
          cart: cart.map(t => ({
            nomi: t.nomi,
            quantity: t.quantity
          }))
        })
      });
      const natija = await javob.json();
      if (!javob.ok || !natija.ok) {
        throw new Error(natija.error || "Buyurtma yuborilmadi.");
      }
      setCart([]);
      setForma(false);
      setSaqlandi(true);
      setIsm("");
      setTelefon("");
      setKocha("");
      setUy("");
      setXonadon("");
    } catch (err) {
      setXato(err.message || "Internetni tekshirib, qayta urinib ko‘ring.");
    } finally {
      setYuborilmoqda(false);
    }
  };

  return (
    <div className={`asl-layer ${cartOpen ? "asl-active" : ""}`}
      inert={!cartOpen} aria-hidden={!cartOpen}>
      <div className="asl-backdrop" onClick={yopish} />
      <section className="asl-panel" role="dialog"
        aria-modal="true" aria-label="Savat">
        <header className="asl-head">
          <div>
            <small>ASL BURGER</small>
            <h2>{saqlandi ? "Tayyor" : forma ? "Buyurtma" : "Savat"}</h2>
          </div>
          <button className="asl-close" onClick={yopish}
            disabled={yuborilmoqda} aria-label="Yopish">×</button>
        </header>
        {saqlandi ? (
          <div className="asl-empty">
            <div className="asl-symbol">✓</div>
            <h3>Buyurtma yuborildi!</h3>
            <p>Buyurtmangiz qabul qilindi. Tez orada siz bilan bog‘lanamiz.</p>
            <button className="asl-primary" onClick={yopish}>Yopish</button>
          </div>
        ) : forma ? (
          <form className="asl-form" onSubmit={tasdiqlash}>
            <button type="button" className="asl-back"
              disabled={yuborilmoqda} onClick={() => setForma(false)}>
              ← Savatga qaytish
            </button>
            <label>Ismingiz
              <input required maxLength={80} value={ism}
                onChange={e => setIsm(e.target.value)}
                placeholder="Ismingizni kiriting" />
            </label>
            <label>Telefon raqam
              <input required type="tel" maxLength={25} value={telefon}
                onChange={e => setTelefon(e.target.value)}
                placeholder="+998 90 123 45 67" />
            </label>
            <label>Ko‘cha
              <input required maxLength={150} value={kocha}
                onChange={e => setKocha(e.target.value)}
                placeholder="Masalan: Amir Temur" />
            </label>
            <label>Uy raqami
              <input required maxLength={20} value={uy}
                onChange={e => setUy(e.target.value)}
                placeholder="Masalan: 15" />
            </label>
            <label>Xonadon (ixtiyoriy)
              <input maxLength={20} value={xonadon}
                onChange={e => setXonadon(e.target.value)}
                placeholder="Masalan: 8" />
            </label>
            <div className="asl-total">
              <span>Jami</span><strong>{narx(jami)}</strong>
            </div>
            {xato && <p role="alert" style={{ color: "#ff6868" }}>{xato}</p>}
            <button className="asl-primary" type="submit" disabled={yuborilmoqda}>
              {yuborilmoqda ? "Yuborilmoqda..." : "Tasdiqlash →"}
            </button>
          </form>
        ) : (
          <>
            <div className="asl-items">
              {!cart.length && (
                <div className="asl-empty">
                  <div className="asl-symbol">🛒</div>
                  <h3>Savat bo‘sh</h3>
                  <p>Menyudan taom tanlang.</p>
                  <button className="asl-primary" onClick={yopish}>Davom etish</button>
                </div>
              )}
              {cart.map(t => (
                <article className="asl-item" key={t.nomi}>
                  <img src={rasmManzil(t.rasm)} alt={t.nomi} />
                  <div className="asl-info">
                    <h3>{t.nomi}</h3>
                    <strong>{narx(t.narxi * t.quantity)}</strong>
                    <div className="asl-counter">
                      <button aria-label="Kamaytirish"
                        onClick={() => ozgartir(t.nomi, -1)}>−</button>
                      <span>{t.quantity}</span>
                      <button aria-label="Ko‘paytirish"
                        onClick={() => ozgartir(t.nomi, 1)}>+</button>
                    </div>
                  </div>
                  <button className="asl-remove" aria-label="O‘chirish"
                    onClick={() => ochir(t.nomi)}>×</button>
                </article>
              ))}
            </div>
            {cart.length > 0 && (
              <footer className="asl-foot">
                <p>{soni} ta mahsulot</p>
                <div className="asl-total">
                  <span>Jami</span><strong>{narx(jami)}</strong>
                </div>
                <button className="asl-primary" onClick={() => setForma(true)}>
                  Buyurtma berish →
                </button>
              </footer>
            )}
          </>
        )}
      </section>
    </div>
  );
}

export default Savat;