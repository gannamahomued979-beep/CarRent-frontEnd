import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      style={{
        backgroundImage: "url('/your-car-image.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "calc(100vh - 72px)",
        display: "flex",
        alignItems: "center",
        position: "relative",
      }}
    >
      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to right, rgba(255,255,255,0.85) 40%, rgba(255,255,255,0.1) 100%)",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 40px",
        }}
      >
        <h1
          style={{
            fontSize: "3.5rem",
            fontWeight: "800",
            color: "#1e1b4b",
            lineHeight: 1.2,
            maxWidth: "520px",
          }}
        >
          Your journey starts with the right car
        </h1>

        <p
          style={{
            marginTop: "1.25rem",
            color: "#374151",
            fontSize: "1.05rem",
            lineHeight: "1.75",
            maxWidth: "440px",
          }}
        >
          Whether you're planning a weekend getaway, a business trip, or just need
          a ride for the day — we've got the perfect car for you. Easy booking,
          flexible options, and unbeatable prices.
        </p>

        <div style={{ marginTop: "2rem", display: "flex", gap: "16px" }}>
          <Link to="/signup" style={{
            backgroundColor: "#4f46e5",
            color: "white",
            padding: "14px 32px",
            borderRadius: "9999px",
            fontSize: "1rem",
            fontWeight: "600",
            cursor: "pointer",
            textDecoration: "none",
          }}>
            Browse Cars
          </Link>

          <button style={{
            backgroundColor: "transparent",
            color: "#4f46e5",
            padding: "14px 32px",
            borderRadius: "9999px",
            border: "2px solid #4f46e5",
            fontSize: "1rem",
            fontWeight: "600",
            cursor: "pointer",
          }}>
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}