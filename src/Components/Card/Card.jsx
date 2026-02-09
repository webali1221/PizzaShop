import React, { useState } from "react";
import "./Card.css";

const Card = ({ img, name, com, sm, sm2, sm3, price, addToCart }) => {
  const [count, setCount] = useState(1);
  const [selectedSize, setSelectedSize] = useState(sm);
  const [highlight, setHighlight] = useState(false); // fon uchun state
  const [showToast, setShowToast] = useState(false); // toast ko'rsatish
  const [toastMessage, setToastMessage] = useState(""); // toast matni

  const min = () => {
    if (count > 1) setCount(count - 1);
  };

  const pil = () => {
    setCount(count + 1);
  };

  const handleAddToCart = () => {
    const item = {
      img,
      name,
      size: selectedSize,
      price: parseFloat(price),
      quantity: count,
    };
    addToCart(item);

    // toast chiqarish
    setToastMessage(`${name} (${selectedSize}cm) korzinaga qo'shildi!`);
    setShowToast(true);
  };

  const handleCardPilus = () => {
    setHighlight(true); // fon o'zgaradi
  };

  return (
    <>
      <div className="card">
        <img src={img} alt="" />
        <div className="card-text">
          <h2>{name}</h2>
          <p
            style={{
              background: highlight
                ? "linear-gradient(261.69deg, #ff6432 12.12%, #ffa228 86.72%)"
                : "transparent",
              padding: highlight ? "5px 10px" : "0",
              borderRadius: highlight ? "5px" : "0",
            }}
          >
            {com}
          </p>

          <div className="btns-sm">
            <button
              className={`sm ${selectedSize === sm ? "active" : ""}`}
              onClick={() => setSelectedSize(sm)}
            >
              {sm}
            </button>
            <button
              className={`sm ${selectedSize === sm2 ? "active" : ""}`}
              onClick={() => setSelectedSize(sm2)}
            >
              {sm2}
            </button>
            <button
              className={`sm ${selectedSize === sm3 ? "active" : ""}`}
              onClick={() => setSelectedSize(sm3)}
            >
              {sm3}
            </button>
          </div>

          <button className="cardpilus" onClick={handleCardPilus}>
            + Ingridients
          </button>

          <div className="price-num">
            <h1>${price}</h1>
            <div className="nums">
              <button onClick={min} className="sm">
                -
              </button>
              <h2>{count}</h2>
              <button onClick={pil} className="sm">
                +
              </button>
            </div>
          </div>
          <button className="cardbtn" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>

      {/* Toast div */}
      {showToast && (
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            background: "#333",
            color: "#fff",
            padding: "15px 20px",
            borderRadius: "8px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
            zIndex: 9999,
          }}
        >
          <p style={{ margin: 0 }}>{toastMessage}</p>
          <button
            onClick={() => setShowToast(false)}
            style={{
              marginTop: "10px",
              background: "#fff",
              color: "#333",
              border: "none",
              borderRadius: "5px",
              padding: "5px 10px",
              cursor: "pointer",
            }}
          >
            OK
          </button>
        </div>
      )}
    </>
  );
};

export default Card;
