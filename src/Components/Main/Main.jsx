import React from "react";
import "./Main.css";
import Card from "../Card/Card.jsx";
import { BsLightningFill } from "react-icons/bs";
import vector from "../../assets/vector .svg";
import sec1pizza from "../../assets/sec_1_pizza.svg";
import heroImage from "../../assets/heroImage.svg";
import pizza from "../../assets/pizza.svg";
import pizza2 from "../../assets/pizza2.svg";
import pizza3 from "../../assets/pizza3.svg";
import pizza4 from "../../assets/pizza4.svg";
import Rectangle from "../../assets/Rectangle 13.png";
import Rectangle2 from "../../assets/Rectangle 10.svg";
import Rectangle3 from "../../assets/Rectangle 11.svg";
import Rectangle4 from "../../assets/Rectangle 12.svg";
import Rectangle5 from "../../assets/Rectangle 9.svg";
import Rectangle6 from "../../assets/Rectangle 10 (1).svg";
import Rectangle7 from "../../assets/Rectangle 11 (1).svg";
import Rectangle8 from "../../assets/Rectangle 12 (1).svg";
import pizzas from "../../assets/Group 60.svg";
import peperon from "../../assets/peperon.svg";

const Main = ({ addToCart }) => {
  return (
    <div>
      <section className="sec-1">
        <div className="sec-1-text">
          <h1>
            The Fastest <img src={vector} alt="" /> <br /> Pizza{" "}
            <span className="lightfill">
              <BsLightningFill />
            </span>
            Delivery
          </h1>
          <p>
            We will deliver juicy pizza for your family in 30 <br /> minutes, if
            the courier is late - <span className="p-s">pizza is free</span>!
          </p>
          <div className="sec-1-text-div">
            <p>Cooking process:</p>
            <img src={sec1pizza} alt="" />
          </div>
          <div className="btns">
            <button className="order"><a href="#menu">To order</a></button>
            <button className="pizza-menu"><a href="#menu">Pizza-Menu</a></button>
          </div>
        </div>
        <img src={heroImage} alt="" />
      </section>
      <section id="menu" className="sec-2">
        <h1>Menu</h1>
        <div className="nav">
          <button className="cotegory">Show All</button>
          <button className="cotegory">Meat</button>
          <button className="cotegory">Vegetarian</button>
          <button className="cotegory">Sea products</button>
          <button className="cotegory">Mushroom</button>
        </div>
        <div className="cards">
          <Card
            img={pizza}
            name="Italian"
            com="Filling: onion, potato, tomato, mushrooms, cheese, meat..."
            sm="22"
            sm2="28"
            sm3="33"
            btn="+ Ingridients"
            price="8.35"
            addToCart={addToCart}
          />
          <Card
            img={pizza2}
            name="Venecia"
            com="Filling: onion, potato, tomato, mushrooms, cheese, meat..."
            sm="22"
            sm2="28"
            sm3="33"
            btn="+ Ingridients"
            price="7.35"
            addToCart={addToCart}
          />
          <Card
            img={pizza3}
            name="Meat"
            com="Filling: onion, potato, tomato, mushrooms, cheese, meat..."
            sm="22"
            sm2="28"
            sm3="33"
            btn="+ Ingridients"
            price="9.35"
            addToCart={addToCart}
          />
          <Card
            img={pizza4}
            name="Cheese"
            com="Filling: onion, potato, tomato, mushrooms, cheese, meat..."
            sm="22"
            sm2="28"
            sm3="33"
            btn="+ Ingridients"
            price="8.35"
            addToCart={addToCart}
          />
        </div>
      </section>
      <div className="HeroImgdiv">
        <img className="rectangl" src={Rectangle} alt="" />
        <h1 className="rectangl-text">MOST POPULAR PIZZA</h1>
      </div>
      <div className="cards">
        <Card
          img={pizza}
          name="Italian"
          com="Filling: onion, potato, tomato, mushrooms, cheese, meat..."
          sm="22"
          sm2="28"
          sm3="33"
          btn="+ Ingridients"
          price="8.35"
          addToCart={addToCart}
        />
        <Card
          img={pizza2}
          name="Venecia"
          com="Filling: onion, potato, tomato, mushrooms, cheese, meat..."
          sm="22"
          sm2="28"
          sm3="33"
          btn="+ Ingridients"
          price="7.35"
          addToCart={addToCart}
        />
        <Card
          img={pizza3}
          name="Meat"
          com="Filling: onion, potato, tomato, mushrooms, cheese, meat..."
          sm="22"
          sm2="28"
          sm3="33"
          btn="+ Ingridients"
          price="9.35"
          addToCart={addToCart}
        />
        <Card
          img={pizza4}
          name="Cheese"
          com="Filling: onion, potato, tomato, mushrooms, cheese, meat..."
          sm="22"
          sm2="28"
          sm3="33"
          btn="+ Ingridients"
          price="8.35"
          addToCart={addToCart}
        />
      </div>
      <section id="events">
        <div className="event-cotegory">
          <div className="cotegory-top-left">
            <div className="cooking">
              <img className="rect-img" src={Rectangle2} alt="" />
              <div className="cooking-text">
                <h2>
                  HOW WE <br /> COOKING
                </h2>
                <button>More</button>
              </div>
            </div>
            <div className="blog">
              <img className="rect-img" src={Rectangle3} alt="" />
              <div className="blog-text">
                <h2>OUR BLOG</h2>
                <button>More</button>
              </div>
            </div>
          </div>
          <div className="cotegory-top-right">
            <h1>Events</h1>
            <p>
              There are regular events in our pizzeria that will <br /> allow
              you to eat delicious food for a lower price!
            </p>
          </div>
        </div>
        <div className="cotegory-main">
          <div className="cotegory-main-left">
            <img className="rect-img1" src={Rectangle4} alt="" />
            <div className="main-left-text">
              <h2>
                TWO PIZZA <br /> FOR 1 PRICE
              </h2>
              <button>More</button>
            </div>
          </div>
          <div className="cotegory-main-right">
            <img className="rect-img1" src={Rectangle5} alt="" />
            <div className="main-right-text">
              <h2>
                KITCHEN <br /> TOUR
              </h2>
              <button>More</button>
            </div>
          </div>
        </div>
        <div className="cotegory-footer">
          <div className="footer-left">
            <img src={Rectangle6} alt="" />
            <div className="main-right-text">
              <h2>
                FREE COFFEE <br /> FOR 3 PIZZA
              </h2>
              <button>More</button>
            </div>
          </div>
          <div className="footer-main">
            <img src={Rectangle7} alt="" />
            <div className="main-right-text">
              <h2>
                OUR <br /> INSTAGRAM
              </h2>
              <button>More</button>
            </div>
          </div>
          <div className="footer-right">
            <img src={Rectangle8} alt="" />
            <div className="footer-right-text">
              <h2>
                WHERE ARE <br /> YOU CHOOSE <br /> US?{" "}
              </h2>
              <button>More</button>
            </div>
          </div>
        </div>
      </section>
      <section id="about" className="about">
        <div className="about-text">
          <h1>About us</h1>
          <p>
            In just a couple of years, we have opened 6 outlets <br /> in
            different cities: Kazan, Chelyabinsk, Ufa, Samara, <br /> Izhevsk,
            and in the future we plan to develop the <br /> network in other
            major cities of Russia.
          </p>
          <img src={pizzas} alt="" />
          <p>
            The kitchen of each point is at least: 400-500 <br /> sq. m. meters,
            hundreds of employees, smoothly <br /> performing work in order to
            receive / prepare / <br /> form / deliver customer orders on time.
          </p>
        </div>
        <img src={peperon} alt="" />
      </section>
    </div>
  );
};

export default Main;