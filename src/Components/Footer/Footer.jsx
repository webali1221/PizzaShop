import React from "react";
import logo from "../../assets/pizzashop.svg";
import "./Footer.css";
import icon from  "../../assets/Group 46.svg"

const Footer = () => {
  return (
    <div>
      <footer>
        <div className="footer">
          <img src={logo} alt="" />
          <div className="ul">
            <h5>Home</h5>
            <li>To Order</li>
            <li>About us</li>
            <li>Events</li>
            <li>Menu</li>
          </div>
          <div className="ul">
            <h5>Events</h5>
            <li>3 Pizza 1 Free Coffee</li>
            <li>2 Pizza for 1 Price</li>
            <li>Kitchen Tour</li>
          </div>
          <div className="ul">
            <h5>Menu</h5>
            <li>Show All</li>
            <li>Seaproducts</li>
            <li>Vegan</li>
            <li>Meat</li>
          </div>
          <div className="ul">
            <h5>About Us</h5>
            <li>Our History</li>
            <li>Why We?</li>
          </div>
        </div>
        <div className="contact">
          <h3>+7 (937) 333-55-33</h3>
          <div className="icons">
            <img src={icon} alt="" />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
