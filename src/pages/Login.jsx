import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../features/auth/authSlice";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import { loginApi } from "../api/authApi";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      const data = await loginApi(email.trim(), password.trim());

      dispatch(
        loginSuccess({
          user: data.user,
          token: data.token,
        })
      );

      toast.success("Login successful");

      if (data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/profile");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <section className="auth-modern-page">
      <div className="auth-modern-card">
        <div className="auth-modern-left">
          <p className="section-mini">Welcome Back</p>
          <h1>Login</h1>
          <p>
            Sign in to continue exploring premium cars and manage your orders.
          </p>
        </div>

        <div className="auth-modern-right">
          <form onSubmit={handleSubmit} className="auth-modern-form">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit" className="btn auth-submit-btn">
              Login
            </button>

            <p className="auth-switch-text">
              Don’t have an account? <Link to="/register">Register</Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}