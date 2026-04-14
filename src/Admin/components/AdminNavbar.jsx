import { Link } from "react-router-dom";

export default function AdminNavbar() {
  return (
    <header style={{
      width: "100%",
      boxSizing: "border-box",
      backgroundColor: "white",
      borderBottom: "1px solid #e5e7eb",
      boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
    }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 40px",
      }}>

        {/* Logo */}
        <Link to="/" style={{ fontWeight: "800", fontSize: "1.4rem", textDecoration: "none", color: "black" }}>
          Car<span style={{ color: "#6366f1" }}>Share</span>
        </Link>

        {/* Right Side */}
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <Link to="/owner" style={{ color: "#6b7280", textDecoration: "none", fontSize: "0.95rem", fontWeight: "500" }}>
            Owner Dashboard
          </Link>
          <span style={{ color: "#6366f1", fontWeight: "700", fontSize: "0.95rem", borderBottom: "2px solid #6366f1", paddingBottom: "2px" }}>
            Admin Portal
          </span>
          <span style={{ fontSize: "1.3rem", cursor: "pointer" }}>🔔</span>
          <span style={{ fontSize: "1.3rem", cursor: "pointer" }}>👤</span>
          <span style={{ fontSize: "1.3rem", cursor: "pointer", color: "#ef4444" }}>⎋</span>
        </div>

      </div>
    </header>
  );
}