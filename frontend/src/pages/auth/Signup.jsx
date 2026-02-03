import React, { useState } from "react";
import "./auth.scss";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Signup = () => {
    const navigate = useNavigate();
    const { signup } = useAuth(); // ✅ use login from context
    const [error, setError] = useState(null);
    const [formData, setFormData] = useState({ username: "", email: "", password: "" });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        // eslint-disable-next-line no-debugger
        debugger;
        e.preventDefault();
        setError(null);

        const { username, email, password } = formData;
        if (username && email && password) {
            try {
                const data = await signup(username, email, password); 
                if (data.success) {
                    localStorage.setItem("user", JSON.stringify(data.user));
                    navigate("/profile");
                } else {
                    setError(data.error || "Signup failed");
                }
            } catch (err) {
                setError("Something went wrong. Please try again.");
                console.error("Signup error:", err);
            }
        }
        else {
            setError("Please fill in all fields.");
        }
    };

    return (
        <div className="auth auth--signup">
            <h2 className="auth__title">Sign Up</h2>
            <form className="auth__form" onSubmit={handleSubmit}>
                <div className="auth__form-group">
                    <label className="auth__label" htmlFor="username">User Name</label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        className="auth__input"
                        value={formData.username}
                        onChange={handleChange}
                        required
                    />
                </div>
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
                <button type="submit" className="auth__btn">Sign Up</button>
                <Link to="/login" className="auth__switch-link">Already have an account? Login</Link>
            </form>
        </div>
    );
};

export default Signup;
