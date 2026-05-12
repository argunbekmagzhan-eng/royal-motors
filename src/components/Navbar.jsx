import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { toast } from "react-toastify";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const goToSection = (sectionId) => {
    if (location.pathname === "/") {
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate("/");
      setTimeout(() => {
        const section = document.getElementById(sectionId);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };

  return (
    <header className="navbar-fixed">
      <div className="navbar-inner-box">
        <div className="logo">Royal Motors</div>

        <nav className="nav-center-menu">
          <NavLink to="/">Home</NavLink>

          <button
            type="button"
            className="nav-text-btn"
            onClick={() => goToSection("models")}
          >
            Models
          </button>

          <button
            type="button"
            className="nav-text-btn"
            onClick={() => goToSection("technology")}
          >
            Technology
          </button>

          <button
            type="button"
            className="nav-text-btn"
            onClick={() => goToSection("about")}
          >
            About
          </button>

          {!isAuthenticated && (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register">Register</NavLink>
            </>
          )}

          {isAuthenticated && user?.role === "user" && (
            <>
              <NavLink to="/cars">Cars</NavLink>
              <NavLink to="/orders">Orders</NavLink>
              <NavLink to="/profile">Profile</NavLink>
              <NavLink to="/favorites">Favorites</NavLink>
            </>
          )}

          {isAuthenticated && user?.role === "admin" && (
            <>
              <NavLink to="/cars">Cars</NavLink>
              <NavLink to="/admin">Dashboard</NavLink>
              <NavLink to="/admin/brands">Brands</NavLink>
              <NavLink to="/admin/cars">Manage Cars</NavLink>
              <NavLink to="/admin/orders">Orders</NavLink>
            </>
          )}
        </nav>

        <div className="nav-right-actions">
          {isAuthenticated && user?.role === "user" && (
            <NavLink to="/cart" className="cart-icon-link" title="Cart">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9" cy="20" r="1"></circle>
                <circle cx="18" cy="20" r="1"></circle>
                <path d="M1 1h4l2.68 12.39a2 2 0 0 0 2 1.61h7.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </NavLink>
          )}

          {isAuthenticated && (
            <button className="btn small-btn" onClick={handleLogout}>
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  );
}