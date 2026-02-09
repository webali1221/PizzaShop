import React, { useState } from "react";
import "./Login.css";
import pizza from "../../assets/04 1.svg";

const Login = ({ onClose, onLogin }) => {
    const [step, setStep] = useState("login");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [signUpUsername, setSignUpUsername] = useState("");
    const [signUpPassword, setSignUpPassword] = useState("");
    const [error, setError] = useState("");
    const [showWelcome, setShowWelcome] = useState(false);
    const [registeredUsers, setRegisteredUsers] = useState({});
    const [showToast, setShowToast] = useState(false);      // toast ko'rsatish
    const [toastMessage, setToastMessage] = useState("");   // toast xabari

    const toggleStep = () => {
        setStep(prev => (prev === "login" ? "email" : "login"));
        setError("");
    };

    const handleOverlayClick = (e) => {
        if (e.target.className === 'overlay') {
            onClose();
        }
    };

    const validateUsername = (name) => {
        if (!/^[a-zA-Z]/.test(name)) return "Username birinchi belgisi harf bo'lishi kerak!";
        if (!/^[a-zA-Z]+$/.test(name)) return "Username faqat harflardan iborat bo'lishi kerak!";
        return null;
    };

    const validatePassword = (pass) => {
        if (pass.length < 6) return "Parol kamida 6 ta belgidan iborat bo'lishi kerak!";
        if (!/^[a-zA-Z0-9]+$/.test(pass)) return "Parol faqat harflar va raqamlardan iborat bo'lishi kerak!";
        return null;
    };

    const handleLoginSubmit = () => {
        setError("");
        if (!username.trim() || !password.trim()) {
            showCenteredToast("Username va parolni kiriting!");
            return;
        }
        if (registeredUsers[username] && registeredUsers[username] === password) {
            setShowWelcome(true);
        } else {
            showCenteredToast("Username yoki parol xato!");
        }
    };

    const handleSignUpSubmit = () => {
        setError("");

        const usernameError = validateUsername(signUpUsername);
        if (usernameError) {
            showCenteredToast(usernameError);
            return;
        }

        const passwordError = validatePassword(signUpPassword);
        if (passwordError) {
            showCenteredToast(passwordError);
            return;
        }

        setRegisteredUsers({
            ...registeredUsers,
            [signUpUsername]: signUpPassword
        });

        setUsername(signUpUsername);
        setPassword(signUpPassword);
        setStep("login");
        setSignUpUsername("");
        setSignUpPassword("");
        showCenteredToast("Ro'yxatdan muvaffaqiyatli o'tdingiz! Endi login qiling.");
    };

    const handleWelcomeOk = () => {
        onLogin(username);
        onClose();
    };

    // Toast ko'rsatish va 3 sekunddan keyin yo'q qilish
    const showCenteredToast = (message) => {
        setToastMessage(message);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    if (showWelcome) {
        return (
            <div className="overlay" onClick={handleOverlayClick}>
                <div className="modal">
                    <span className="close" onClick={onClose}>✕</span>
                    <div
                        className="modal-right"
                        style={{ backgroundImage: `url(${pizza})` }}
                    ></div>
                    <div className="modal-left welcome-screen">
                        <h2>Welcome, {username}!</h2>
                        <button onClick={handleWelcomeOk} className="ok-button">OK</button>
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
            </div>
        );
    }

    return (
        <div className="overlay" onClick={handleOverlayClick}>
            <div className="modal">
                <span className="close" onClick={onClose}>✕</span>

                <div
                    className="modal-right"
                    style={{ backgroundImage: `url(${pizza})` }}
                ></div>

                <div className="modal-left">
                    <h2>{step === "login" ? "Login in" : "Sign in"}</h2>

                    {step === "login" && (
                        <>
                            <input 
                                type="text" 
                                placeholder="Username" 
                                value={username}
                                onChange={(e) => { setUsername(e.target.value); setError(""); }}
                            />
                            <input 
                                type="password" 
                                placeholder="Password" 
                                value={password}
                                onChange={(e) => { setPassword(e.target.value); setError(""); }}
                            />
                            {error && <p className="error-message">{error}</p>}
                            <button onClick={handleLoginSubmit}>Kirish</button>
                            <p className="toggle-text">
                                Akkauntingiz yo'qmi? <span onClick={toggleStep}>Sign in</span>
                            </p>
                        </>
                    )}

                    {step === "email" && (
                        <>
                            <input
                                type="text"
                                placeholder="Username"
                                value={signUpUsername}
                                onChange={(e) => { setSignUpUsername(e.target.value); setError(""); }}
                            />
                            <input
                                type="password"
                                placeholder="Password"
                                value={signUpPassword}
                                onChange={(e) => { setSignUpPassword(e.target.value); setError(""); }}
                            />
                            {error && <p className="error-message">{error}</p>}
                            <button onClick={handleSignUpSubmit}>Ro'yxatdan o'tish</button>
                            <p className="back-text" onClick={toggleStep}>
                                <button>Back to Login</button>
                            </p>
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
        </div>
    );
};

export default Login;
