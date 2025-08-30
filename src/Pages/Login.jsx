import React, { useState } from "react";
import axios from "axios";
import "./Css/Login.css";
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { FaGoogle, FaTwitter } from "react-icons/fa"; // icons

const Auth = () => {
  const [mode, setMode] = useState("login");
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const url = mode === "login" ? "http://localhost:5000/login" : "http://localhost:5000/signup";
      const payload = mode === "login" ? { email: formData.email, password: formData.password } : formData;
      const res = await axios.post(url, payload);

      if (res.data.success) {
        toast.success(mode === "login" ? "⭐ Login Successful!" : "⭐ Signup Successful!");
        localStorage.setItem("token", res.data.token);
      }
    } catch (err) {
      toast.error("❌ Login/Signup Failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => window.location.href = "http://localhost:5000/auth/google";
  const handleTwitterLogin = () => window.location.href = "http://localhost:5000/auth/twitter";

  return (
    <div className="auth-container">
      {/* 🎈 Animated Balloons Background */}
      <div className="balloons">
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={i} className="balloon"></div>
        ))}
      </div>

      <div className="auth-box">
        <h2>{mode === "login" ? "Login" : "Signup"}</h2>
        <form onSubmit={handleSubmit}>
          {mode === "signup" && (
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? "Processing..." : mode === "login" ? "Login" : "Signup"}
          </button>
        </form>

        {/* Social login buttons */}
        <div className="social-login">
          <button className="google-btn" onClick={handleGoogleLogin}>
            <FaGoogle /> Google
          </button>
          <button className="twitter-btn" onClick={handleTwitterLogin}>
            <FaTwitter /> Twitter
          </button>
        </div>

        <div className="switch-mode">
          {mode === "login" ? (
            <p>
              Don't have an account? <span onClick={() => setMode("signup")}>Signup</span>
            </p>
          ) : (
            <p>
              Already have an account? <span onClick={() => setMode("login")}>Login</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;
