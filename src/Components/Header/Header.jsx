import React, { useState } from "react";
import "./Header.css";
import logo from "../../assets/pizzashop.svg";
import { AiTwotoneShopping } from "react-icons/ai";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

const Header = ({ onLoginClick, onCartClick, user, onLogout, cartCount }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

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

        <nav className="desktop-nav">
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
            <button onClick={onLoginClick} className="header-login-btn">Log in</button>
          )}

          <button className="shopping-bag" onClick={onCartClick}>
            <AiTwotoneShopping />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>

          <button className="menu-toggle" onClick={() => setShowMenu(true)}>
            <FaBars />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {showMenu && (
        <div className="mobile-menu-overlay" onClick={() => setShowMenu(false)}>
          <div className="mobile-menu-sidebar" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-menu-header">
              <div className="logo">
                <img src={logo} alt="" />
              </div>
              <button className="close-btn" onClick={() => setShowMenu(false)}>
                <FaTimes />
              </button>
            </div>
            
            <nav className="mobile-menu-nav">
              <ul>
                <li>
                  <Link to="/" className="nav-link" onClick={() => setShowMenu(false)}>Home</Link>
                </li>
                <li>
                  <a
                    href="#menu"
                    className="nav-link"
                    onClick={(e) => {
                      handleScroll(e, "menu");
                      setShowMenu(false);
                    }}
                  >
                    Menu
                  </a>
                </li>
                <li>
                  <a
                    href="#events"
                    className="nav-link"
                    onClick={(e) => {
                      handleScroll(e, "events");
                      setShowMenu(false);
                    }}
                  >
                    Events
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="nav-link"
                    onClick={(e) => {
                      handleScroll(e, "about");
                      setShowMenu(false);
                    }}
                  >
                    About us
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
