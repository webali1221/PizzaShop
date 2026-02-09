import React, { useState } from "react";
import "./Header.css";
import logo from "../../assets/pizzashop.svg";
import { AiTwotoneShopping } from "react-icons/ai";
import { Link } from "react-router-dom";

const Header = ({ onLoginClick, onCartClick, user, onLogout, cartCount }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  // Smooth scroll function
  const handleScroll = (e, targetId) => {
    e.preventDefault(); // default linkni o‘chirish
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" }); // smooth scroll
    }
  };

  return (
    <div>
      <header>
        <div className="logo">
          <img src={logo} alt="" />
        </div>

        <nav>
          <ul>
            <li>
              <Link to="/" className="nav-link">Home</Link>
            </li>
            <li>
              <a
                href="#menu"
                className="nav-link"
                onClick={(e) => handleScroll(e, "menu")}
              >
                Menu
              </a>
            </li>
            <li>
              <a
                href="#events"
                className="nav-link"
                onClick={(e) => handleScroll(e, "events")}
              >
                Events
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="nav-link"
                onClick={(e) => handleScroll(e, "about")}
              >
                About us
              </a>
            </li>
          </ul>
        </nav>

        <div className="btns">
          {user ? (
            <div className="user-dropdown">
              <button onClick={() => setShowDropdown(!showDropdown)}>
                {user}
              </button>

              {showDropdown && (
                <div className="dropdown-menu">
                  <button onClick={onLogout}>Akkauntdan chiqish</button>
                </div>
              )}
            </div>
          ) : (
            <button onClick={onLoginClick}>Log in</button>
          )}

          <button className="shopping-bag" onClick={onCartClick}>
            <AiTwotoneShopping />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </header>
    </div>
  );
};

export default Header;
