import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./Components/Header/Header";
import Main from "./Components/Main/Main";
import Footer from "./Components/Footer/Footer.jsx";
import Login from "./Components/Login/Login.jsx";
import Cart from "./Components/Cart/Cart.jsx";

import "./App.css";

const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

  const handleLogin = (username) => {
    setUser(username);
    setShowLogin(false);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const addToCart = (item) => {
    const existingItem = cart.find(
      (cartItem) => cartItem.name === item.name && cartItem.size === item.size
    );

    if (existingItem) {
      setCart(
        cart.map((cartItem) =>
          cartItem.name === item.name && cartItem.size === item.size
            ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
            : cartItem
        )
      );
    } else {
      setCart([...cart, item]);
    }
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const updateQuantity = (index, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(index);
    } else {
      setCart(
        cart.map((item, i) => (i === index ? { ...item, quantity: newQuantity } : item))
      );
    }
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <BrowserRouter>
      <div className="container">
        <Header 
          onLoginClick={() => setShowLogin(true)} 
          onCartClick={() => setShowCart(true)}
          user={user}
          onLogout={handleLogout}
          cartCount={getTotalItems()}
        />

        <Routes>
          <Route path="/" element={<Main addToCart={addToCart} />} />
        </Routes>

        <Footer />

        {showLogin && <Login onClose={() => setShowLogin(false)} onLogin={handleLogin} />}
        {showCart && (
          <Cart 
            onClose={() => setShowCart(false)} 
            cartItems={cart}
            removeFromCart={removeFromCart}
            updateQuantity={updateQuantity}
            user={user}
          />
        )}
      </div>
    </BrowserRouter>
  );
};

export default App;