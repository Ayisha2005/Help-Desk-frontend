import { Outlet } from "react-router-dom";

export default function UserLayout() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      
      {/* Sidebar */}
      <div
        style={{
          width: "260px",
          background: "linear-gradient(to bottom, #0bb, #099)",
          padding: "20px",
          color: "#fff"
        }}
      >
        <h2>HelpDesk Pro</h2>
        <p style={{ opacity: 0.9 }}>Role: user</p>

        <ul style={{ listStyle: "none", padding: 0, marginTop: "30px" }}>
          <li style={{ marginBottom: "15px" }}>Dashboard</li>
          <li style={{ marginBottom: "15px" }}>Create Ticket</li>
          <li style={{ marginBottom: "15px" }}>My Tickets</li>
          <li style={{ marginBottom: "15px" }}>Profile</li>
        </ul>
      </div>

      {/* Page Content */}
      <div style={{ flex: 1, padding: "40px" }}>
        <Outlet />
      </div>
    </div>
  );
}