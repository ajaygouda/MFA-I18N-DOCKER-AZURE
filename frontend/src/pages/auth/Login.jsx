import React, { useState } from "react";
import "./auth.scss";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

const Login = () => {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const { login } = useAuth(); // ✅ use login from context

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        const { email, password } = formData;
        if (email && password) {
            try {
                const data = await login(email, password); // ✅ call context login
                if (data.success) {
                    localStorage.setItem("user", JSON.stringify(data.user));
                    navigate("/profile");
                } else {
                    setError(data.error || "Login failed");
                }
            } catch (err) {
                setError("Something went wrong. Please try again.");
                console.error("Login error:", err);
            }
        }
        else{
            setError("Please fill in all fields.");
        }
    };

    return (
        <div className="auth auth--login">
            <h2 className="auth__title">Login</h2>
            <form className="auth__form" onSubmit={handleSubmit}>
                <div className="auth__form-group">
                    <label className="auth__label" htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        className="auth__input"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="auth__form-group">
                    <label className="auth__label" htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        className="auth__input"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>
                {error && <p className="auth__error">{error}</p>}
                <button type="submit" className="auth__btn">Login</button>
                <Link to="/signup" className="auth__switch-link">
                    Don't have an account? Sign Up
                </Link>
            </form>
        </div>
    );
};

export default Login;
