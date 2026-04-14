export default function Footer() {
    return (
        <footer style={{ backgroundColor: "#f1f3f5", padding: "12px 60px 8px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>

                {/* Left */}
                <div style={{ maxWidth: "200px" }}>
                    <h3 style={{ fontWeight: "800", fontSize: "1.1rem", marginBottom: "12px" }}>
                        Car<span style={{ color: "#6366f1" }}>Share</span>
                    </h3>
                    <p style={{ color: "#6b7280", fontSize: "0.85rem", lineHeight: "1.6" }}>
                        Premium car sharing for the modern explorer. Redefining mobility one journey at a time.
                    </p>
                </div>

                {/* Platform */}
                <div>
                    <h4 style={{ fontWeight: "700", fontSize: "0.75rem", letterSpacing: "0.1em", marginBottom: "12px", color: "#374151" }}>
                        PLATFORM
                    </h4>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                        <li><a href="#" style={{ color: "#6b7280", textDecoration: "none", fontSize: "0.85rem" }}>Help Center</a></li>
                        <li><a href="#" style={{ color: "#6b7280", textDecoration: "none", fontSize: "0.85rem" }}>Fleet Solutions</a></li>
                    </ul>
                </div>

                {/* Legal */}
                <div>
                    <h4 style={{ fontWeight: "700", fontSize: "0.75rem", letterSpacing: "0.1em", marginBottom: "12px", color: "#374151" }}>
                        LEGAL
                    </h4>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                        <li><a href="#" style={{ color: "#6b7280", textDecoration: "none", fontSize: "0.85rem" }}>Privacy Policy</a></li>
                        <li><a href="#" style={{ color: "#6b7280", textDecoration: "none", fontSize: "0.85rem" }}>Terms of Service</a></li>
                    </ul>
                </div>

            </div>

            {/* Bottom */}
            <div style={{ borderTop: "1px solid #dee2e6", paddingTop: "5px" }}>
                <p style={{ color: "#9ca3af", fontSize: "0.75rem", letterSpacing: "0.08em" }}>
                    © 2024 CARSHARE MOBILITY. ALL RIGHTS RESERVED.
                </p>
            </div>
        </footer>
    );
}