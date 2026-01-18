import { Outlet, Link } from "react-router-dom";
import "./Dashboard.css";

export default function DashboardLayout() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      
      {/* Sidebar */}
      <div
        style={{
          width: "260px",
          background: "#0aa6a6",
          color: "#fff",
          padding: "20px",
        }}
      >
        <h2>HelpDesk Pro</h2>
        <p>Role: user</p>

        <nav style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <Link to="" style={{ color: "#fff" }}>Dashboard</Link>
          <Link to="create-ticket" style={{ color: "#fff" }}>Create Ticket</Link>
          <Link to="my-tickets" style={{ color: "#fff" }}>My Tickets</Link>
          <Link to="profile" style={{ color: "#fff" }}>Profile</Link>
        </nav>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "30px" }}>
        <Outlet />
      </div>
    </div>
  );
}