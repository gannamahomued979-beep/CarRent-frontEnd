import { Link } from "react-router-dom";
import Navbar from "../HomePage/components/Navbar";
import Footer from "../footer";


export default function SignupPage() {
  return (
    <>
      <Navbar />
      <div style={{
        minHeight: "calc(100vh - 80px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f5ff",
      }}>
        <div style={{
          background: "white",
          padding: "48px",
          borderRadius: "24px",
          boxShadow: "0 8px 32px rgba(99,102,241,0.1)",
          width: "100%",
          maxWidth: "420px",
        }}>
          <h2 style={{ fontSize: "1.75rem", fontWeight: "800", color: "#1e1b4b", marginBottom: "8px" }}>
            Create account
          </h2>
          <p style={{ color: "#6b7280", marginBottom: "32px" }}>Join CarShare today</p>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <input
              type="text"
              placeholder="Full name"
              style={{ padding: "12px 16px", borderRadius: "10px", border: "2px solid #e5e7eb", fontSize: "1rem", outline: "none" }}
            />
            <input
              type="email"
              placeholder="Email address"
              style={{ padding: "12px 16px", borderRadius: "10px", border: "2px solid #e5e7eb", fontSize: "1rem", outline: "none" }}
            />
            <input
              type="password"
              placeholder="Password"
              style={{ padding: "12px 16px", borderRadius: "10px", border: "2px solid #e5e7eb", fontSize: "1rem", outline: "none" }}
            />
            <button style={{
              backgroundColor: "#6366f1",
              color: "white",
              padding: "14px",
              borderRadius: "10px",
              border: "none",
              fontSize: "1rem",
              fontWeight: "700",
              cursor: "pointer",
              marginTop: "8px",
            }}>
              Sign Up
            </button>
          </div>

          <p style={{ textAlign: "center", marginTop: "24px", color: "#6b7280" }}>
            Already have an account?{" "}
            <Link to="/login" style={{ color: "#6366f1", fontWeight: "600", textDecoration: "none" }}>
              Login
            </Link>
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}