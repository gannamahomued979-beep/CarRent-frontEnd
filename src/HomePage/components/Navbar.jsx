import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header style={{ width: "100%", boxSizing: "border-box" }} className="bg-white border-b shadow-md">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 40px" }}>

        <Link to="/" style={{ fontWeight: "bold", fontSize: "1.75rem", textDecoration: "none", color: "black" }}>
          Car<span style={{ color: "#6366f1" }}>Share</span>
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Link to="/signup" className="signup-btn">Sign Up</Link>
          <Link to="/login" className="login-btn">Login</Link>
        </div>

      </div>
    </header>
  );
}