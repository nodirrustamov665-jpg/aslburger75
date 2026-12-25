import "./ichimliklar.css";
import { useState } from "react";

function Ichimliklar({ addToCart }) {
  const [search, setSearch] = useState("");

  const drinks = [
    {
      nomi: "Coca-Cola",
      narxi: "18 000 so'm",
      rasm: "/Cola.png",
      className: "box1",
    },
    {
      nomi: "Pepsi",
      narxi: "18 000 so'm",
      rasm: "/Pepsii.png",
      className: "box2",
    },
    {
      nomi: "Fanta",
      narxi: "18 000 so'm",
      rasm: "/Fanta.png",
      className: "box3",
    },
    {
      nomi: "Sprite",
      narxi: "16 000 so'm",
      rasm: "/Spritee.png",
      className: "box4",
    },
    {
      nomi: "Mirinda",
      narxi: "16 000 so'm",
      rasm: "/Mirinda.png",
      className: "box5",
    },
    {
      nomi: "Adrenaline",
      narxi: "15 000 so'm",
      rasm: "/adrenaline.png",
      className: "box6",
    },
    {
      nomi: "Flash",
      narxi: "15 000 so'm",
      rasm: "/flash.png",
      className: "box7",
    },
    {
      nomi: "Red Bull",
      narxi: "20 000 so'm",
      rasm: "/redbull.png",
      className: "box8",
    },
    {
      nomi: "Mountain Dew",
      narxi: "18 000 so'm",
      rasm: "/mountaindew.png",
      className: "box9",
    },
    {
      nomi: "Mineral",
      narxi: "6 000 so'm",
      rasm: "/mineral.png",
      className: "box10",
    },
    {
      nomi: "Oddiy suv",
      narxi: "5 000 so'm",
      rasm: "/oodiysuv.png",
      className: "box11",
    },
    {
      nomi: "Bonaqua",
      narxi: "7 000 so'm",
      rasm: "/bonaqua.png",
      className: "box12",
    },
    {
      nomi: "Pure Life",
      narxi: "7 000 so'm",
      rasm: "/purelife.png",
      className: "box13",
    },
    {
      nomi: "Olma Sharbati",
      narxi: "5 000 so'm",
      rasm: "/olma.png",
      className: "box14",
    },
  ];

  const filteredDrinks = drinks.filter((drink) =>
    drink.nomi.toLowerCase().includes(search.toLowerCase())
  );

  const gazliIchimliklar = filteredDrinks.filter((drink) =>
    [
      "Coca-Cola",
      "Pepsi",
      "Fanta",
      "Sprite",
      "Mirinda",
      "Adrenaline",
      "Flash",
      "Red Bull",
      "Mountain Dew",
    ].includes(drink.nomi)
  );

  const gazsizIchimliklar = filteredDrinks.filter((drink) =>
    [
      "Mineral",
      "Oddiy suv",
      "Bonaqua",
      "Pure Life",
      "Olma Sharbati",
    ].includes(drink.nomi)
  );

  return (
    <div className="ichimliklar">
      <h1>Bizning Ichimliklar</h1>

      <input
        type="text"
        placeholder="Ichimlik nomini kiriting"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="drink-boxes">
        {gazliIchimliklar.map((drink) => (
          <div className={drink.className} key={drink.nomi}>
            <img src={drink.rasm} alt={drink.nomi} />

            <h3>{drink.nomi}</h3>

            <p>{drink.narxi}</p>

            <button onClick={() => addToCart(drink)}>
              🛒 Savatga qo'shish
            </button>
          </div>
        ))}
      </div>

      <div className="suvlar">
        <div className="title">
          <h1>Gazsiz Ichimliklar</h1>
        </div>

        <div className="drink-boxes">
          {gazsizIchimliklar.map((drink) => (
            <div className={drink.className} key={drink.nomi}>
              <img src={drink.rasm} alt={drink.nomi} />

              <h3>{drink.nomi}</h3>

              <p>{drink.narxi}</p>

              <button onClick={() => addToCart(drink)}>
                🛒 Savatga qo'shish
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Ichimliklar;