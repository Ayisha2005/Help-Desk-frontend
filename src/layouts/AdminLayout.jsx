import { Outlet, Link } from "react-router-dom";

export default function AdminLayout() {
  const user = JSON.parse(localStorage.getItem("user"));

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
        <p>Role: {user?.role || "admin"}</p>

        <nav style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <Link to="/admin" style={{ color: "#fff" }}>
            Dashboard
          </Link>
          <Link to="/admin/tickets" style={{ color: "#fff" }}>
            All Tickets
          </Link>
          <Link to="/admin/reports" style={{ color: "#fff" }}>
            Reports
          </Link>
          <Link to="/admin/profile" style={{ color: "#fff" }}>
            Profile
          </Link>
        </nav>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "30px", background: "#0d6efd" }}>
        <Outlet />
      </div>
    </div>
  );
}