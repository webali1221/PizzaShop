import React from "react";
import "./Cart.css";
import { FaMinus, FaPlus } from "react-icons/fa";

const Cart = ({ onClose, cartItems, removeFromCart, updateQuantity, user }) => {
    const [showCheckout, setShowCheckout] = React.useState(false);
    const [showToast, setShowToast] = React.useState(false); // toast uchun
    const [toastMessage, setToastMessage] = React.useState("");

    const handleOverlayClick = (e) => {
        if (e.target.className === "cart-overlay") {
            onClose();
        }
    };

    const getTotalPrice = () => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
    };

    const handleCheckout = () => {
        if (!user) {
            showCenteredToast("Iltimos, avval akkauntingizga kiring!");
            return;
        }
        setShowCheckout(true);
    };

    const handleConfirmOrder = () => {
        showCenteredToast("Buyurtma qilindi! Tez orada yetkazib beramiz 🍕");
        setShowCheckout(false);
        onClose();
    };

    // Toast ko'rsatish va 3 sekunddan keyin yo'q qilish funksiyasi
    const showCenteredToast = (message) => {
        setToastMessage(message);
        setShowToast(true);

        // 3 sekunddan keyin avtomatik yo'q qilish
        setTimeout(() => {
            setShowToast(false);
        }, 3000);
    };

    if (showCheckout) {
        return (
            <div className="cart-overlay" onClick={handleOverlayClick}>
                <div className="cart-sidebar checkout-screen">
                    <h2>Buyurtma tasdiqlash</h2>
                    <div className="checkout-content">
                        <p className="user-name">Foydalanuvchi: <strong>{user}</strong></p>
                        <div className="order-summary">
                            <h3>Buyurtma tafsilotlari:</h3>
                            {cartItems.map((item, index) => (
                                <div key={index} className="summary-item">
                                    <p>{item.name} ({item.size}cm) x {item.quantity}</p>
                                    <p>${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                            ))}
                            <div className="summary-total">
                                <h3>Jami:</h3>
                                <h3>${getTotalPrice()}</h3>
                            </div>
                        </div>
                        <div className="checkout-buttons">
                            <button className="confirm-btn" onClick={handleConfirmOrder}>
                                Tasdiqlash
                            </button>
                            <button className="cancel-btn" onClick={() => setShowCheckout(false)}>
                                Bekor qilish
                            </button>
                        </div>
                    </div>
                </div>

                {/* Toast */}
                {showToast && (
                    <div style={{
                        position: "fixed",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        background: "#333",
                        color: "#fff",
                        padding: "20px 30px",
                        borderRadius: "10px",
                        boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
                        zIndex: 9999,
                        textAlign: "center",
                    }}>
                        <p style={{ margin: 0 }}>{toastMessage}</p>
                        <button
                            style={{
                                marginTop: "15px",
                                background: "#fff",
                                color: "#333",
                                border: "none",
                                borderRadius: "5px",
                                padding: "5px 12px",
                                cursor: "pointer",
                            }}
                            onClick={() => setShowToast(false)}
                        >
                            OK
                        </button>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="cart-overlay" onClick={handleOverlayClick}>
            <div className="cart-sidebar">
                <div className="cart-header">
                    <h2>Korzina</h2>
                    <span className="close" onClick={onClose}>✕</span>
                </div>

                {cartItems.length === 0 ? (
                    <div className="empty-cart">
                        <p>Korzina bo'sh</p>
                    </div>
                ) : (
                    <>
                        <div className="cart-items">
                            {cartItems.map((item, index) => (
                                <div key={index} className="cart-item">
                                    <img src={item.img} alt={item.name} />
                                    <div className="cart-item-details">
                                        <h3>{item.name}</h3>
                                        <p>Size: {item.size}cm</p>
                                        <p className="item-price">${item.price.toFixed(2)}</p>
                                    </div>
                                    <div className="cart-item-quantity">
                                        <button className="min" onClick={() => updateQuantity(index, item.quantity - 1)}>
                                            <FaMinus />
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button className="pil" onClick={() => updateQuantity(index, item.quantity + 1)}>
                                            <FaPlus />
                                        </button>
                                    </div>
                                    <button
                                        className="remove-btn"
                                        onClick={() => removeFromCart(index)}
                                    >
                                        🗑️
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="cart-footer">
                            <div className="cart-total">
                                <h3>Jami:</h3>
                                <h3>${getTotalPrice()}</h3>
                            </div>
                            <button className="checkout-btn" onClick={handleCheckout}>
                                Buyurtma berish
                            </button>
                        </div>
                    </>
                )}

                {/* Toast */}
                {showToast && (
                    <div style={{
                        position: "fixed",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        background: "#333",
                        color: "#fff",
                        padding: "20px 30px",
                        borderRadius: "10px",
                        boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
                        zIndex: 9999,
                        textAlign: "center",
                    }}>
                        <p style={{ margin: 0 }}>{toastMessage}</p>
                        <button
                            style={{
                                marginTop: "15px",
                                background: "#fff",
                                color: "#333",
                                border: "none",
                                borderRadius: "5px",
                                padding: "5px 12px",
                                cursor: "pointer",
                            }}
                            onClick={() => setShowToast(false)}
                        >
                            OK
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;
