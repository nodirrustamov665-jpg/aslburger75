import "./boshSahifa.css";
import { NavLink } from "react-router-dom";

function BoshSahifa() {
  return (
    <main className="homePage">

      <section className="hero">

        <div className="heroGlow"></div>

        <div className="heroText">

          <div className="smallText">
            <span className="statusDot"></span>
            ASL BURGER • PREMIUM
          </div>

          <h1>
            ASL <span>BURGER</span>
          </h1>

          <h2>Haqiqiy mazani his qiling!</h2>

          <p>
            Yangi mahsulotlar, mazali burgerlar,
            issiq lavashlar va ajoyib ta'm.
            Barchasi ASL BURGERda!
          </p>

          <NavLink to="/taomlar" className="heroBtn">
            🍔 Taomlarni ko‘rish
            <span>→</span>
          </NavLink>

        </div>

        <div className="heroImage">

          <div className="burgerCircle"></div>

          <img
            src="/aslburgerhome.png"
            alt="ASL Burger"
          />

        </div>

      </section>

      <section className="homeCards">

        <div className="homeCard">
          <div className="cardIcon">🍔</div>
          <h3>Sifatli taomlar</h3>
          <p>Har kuni yangi va mazali taomlar.</p>
        </div>

        <div className="homeCard">
          <div className="cardIcon">⚡</div>
          <h3>Tez xizmat</h3>
          <p>Buyurtmangizni tez tayyorlaymiz.</p>
        </div>

        <div className="homeCard">
          <div className="cardIcon">🥤</div>
          <h3>Sovuq ichimliklar</h3>
          <p>Eng sevimli ichimliklaringiz bizda.</p>
        </div>

      </section>

    </main>
  );
}

export default BoshSahifa;