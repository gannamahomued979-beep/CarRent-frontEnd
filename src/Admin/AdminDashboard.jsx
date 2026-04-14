import Footer from "../footer";
import "./components/AdminDashboard.css";
import { useState } from "react";
import { INITIAL_USERS, INITIAL_CAR_POSTS } from "./mockData";
import AdminNavbar from "./components/AdminNavbar";

export default function AdminDashboard() {
  const [totalUsers, setTotalUsers] = useState(12482);
  const [totalActiveCars, setTotalActiveCars] = useState(3105);
  const [pendingUsers, setPendingUsers] = useState(INITIAL_USERS);
  const [pendingCarPosts, setPendingCarPosts] = useState(INITIAL_CAR_POSTS);

  const pendingCount = pendingUsers.length + pendingCarPosts.length;

  const handleApproveUser = (id) => {
    setTotalUsers((p) => p + 1);
    setPendingUsers((p) => p.filter((u) => u.id !== id));
  };
  const handleRejectUser = (id) => setPendingUsers((p) => p.filter((u) => u.id !== id));
  const handleApproveCar = (id) => {
    setTotalActiveCars((p) => p + 1);
    setPendingCarPosts((p) => p.filter((c) => c.id !== id));
  };
  const handleRejectCar = (id) => setPendingCarPosts((p) => p.filter((c) => c.id !== id));

  return (
    <>
      <AdminNavbar />
      <div style={{ backgroundColor: "#f8f9fb", minHeight: "100vh", padding: "40px" }}>
        <div style={{ maxWidth: "960px", margin: "0 auto" }}>

          {/* Header */}
          <h1 style={{ fontSize: "2rem", fontWeight: "800", color: "#111827", marginBottom: "8px" }}>
            Admin Approval Console
          </h1>
          <p style={{ color: "#6b7280", marginBottom: "32px" }}>
            Review and manage incoming platform requests to maintain the high standards of the CarShare mobility fleet.
          </p>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginBottom: "40px" }}>

            <div style={{ background: "white", borderRadius: "16px", padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <p style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.08em", color: "#6b7280", marginBottom: "12px" }}>TOTAL USERS</p>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontSize: "2rem", fontWeight: "800", color: "#111827" }}>{totalUsers.toLocaleString('en-US')}</span>
                <span style={{ fontSize: "0.8rem", color: "#10b981", fontWeight: "600" }}>+12%</span>
              </div>
            </div>

            <div style={{ background: "white", borderRadius: "16px", padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <p style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.08em", color: "#6b7280", marginBottom: "12px" }}>TOTAL ACTIVE CARS</p>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontSize: "2rem", fontWeight: "800", color: "#111827" }}>{totalActiveCars.toLocaleString('en-US')}</span>
                <span style={{ fontSize: "0.8rem", color: "#10b981", fontWeight: "600" }}>+5.2%</span>
              </div>
            </div>

            <div style={{ background: "white", borderRadius: "16px", padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <p style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.08em", color: "#6b7280", marginBottom: "12px" }}>PENDING APPROVALS</p>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontSize: "2rem", fontWeight: "800", color: "#111827" }}>{pendingCount}</span>
                <span style={{ fontSize: "0.75rem", backgroundColor: "#fef3c7", color: "#d97706", fontWeight: "600", padding: "4px 10px", borderRadius: "20px" }}>Requires Action</span>
              </div>
            </div>

          </div>

          {/* Manage Users */}
          <div style={{ background: "white", borderRadius: "16px", padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", marginBottom: "32px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h2 style={{ fontSize: "1.25rem", fontWeight: "800", color: "#111827" }}>Manage Users</h2>
              <span style={{ color: "#6366f1", fontWeight: "600", fontSize: "0.9rem", cursor: "pointer" }}>View All Users</span>
            </div>

            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #f3f4f6" }}>
                  {["OWNER NAME", "EMAIL ADDRESS", "DATE REGISTERED", "ACTIONS"].map((h) => (
                    <th key={h} style={{ textAlign: "left", fontSize: "0.75rem", fontWeight: "700", color: "#9ca3af", letterSpacing: "0.08em", paddingBottom: "12px" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pendingUsers.map((u) => (
                  <tr key={u.id} style={{ borderBottom: "1px solid #f9fafb" }}>
                    <td style={{ padding: "16px 0", display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{ width: "36px", height: "36px", borderRadius: "50%", backgroundColor: "#e0e7ff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", color: "#6366f1", fontSize: "0.8rem" }}>
                        {u.ownerName.slice(0, 2).toUpperCase()}
                      </div>
                      <span style={{ fontWeight: "600", color: "#111827" }}>{u.fullName}</span>
                    </td>
                    <td style={{ color: "#6b7280", fontSize: "0.9rem" }}>{u.email}</td>
                    <td style={{ color: "#6b7280", fontSize: "0.9rem" }}>{u.dateRequested}</td>
                    <td>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <button onClick={() => handleApproveUser(u.id)} className="btn-approve">Approve</button>
                        <button onClick={() => handleRejectUser(u.id)} className="btn-reject">Reject</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Manage Car Posts */}
          <div style={{ background: "white", borderRadius: "16px", padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h2 style={{ fontSize: "1.25rem", fontWeight: "800", color: "#111827" }}>Manage Car Posts</h2>
              <div style={{ display: "flex", gap: "8px" }}>
                <span style={{ backgroundColor: "#6366f1", color: "white", padding: "6px 14px", borderRadius: "20px", fontSize: "0.8rem", fontWeight: "600" }}>Pending ({pendingCarPosts.length})</span>
                <span style={{ backgroundColor: "#f3f4f6", color: "#6b7280", padding: "6px 14px", borderRadius: "20px", fontSize: "0.8rem", fontWeight: "600" }}>Approved</span>
              </div>
            </div>

            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #f3f4f6" }}>
                  {["STATUS", "CAR MODEL", "OWNER", "DATE SUBMITTED", "ACTIONS"].map((h) => (
                    <th key={h} style={{ textAlign: "left", fontSize: "0.75rem", fontWeight: "700", color: "#9ca3af", letterSpacing: "0.08em", paddingBottom: "12px" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pendingCarPosts.map((c) => (
                  <tr key={c.id} style={{ borderBottom: "1px solid #f9fafb" }}>
                    <td style={{ padding: "16px 0" }}>
                      <span style={{ backgroundColor: "#fef3c7", color: "#d97706", fontSize: "0.75rem", fontWeight: "700", padding: "4px 10px", borderRadius: "6px" }}>PENDING</span>
                    </td>
                    <td style={{ fontWeight: "600", color: "#111827" }}>{c.carModel}</td>
                    <td style={{ color: "#6b7280", fontSize: "0.9rem" }}>{c.owner}</td>
                    <td style={{ color: "#6b7280", fontSize: "0.9rem" }}>{c.dateSubmitted}</td>
                    <td>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <button className="btn-review">Review</button>
                        <button onClick={() => handleApproveCar(c.id)} className="btn-approve-filled">Approve</button>
                        <button onClick={() => handleRejectCar(c.id)} className="btn-reject">Reject</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
       <Footer />
    </>
  );
}