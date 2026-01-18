import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// auth
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// user layout + pages
import DashboardLayout from "./layouts/DashboardLayout";
import DashboardHome from "./pages/dashboard/DashboardHome";
import CreateTicket from "./pages/dashboard/CreateTicket";
import MyTickets from "./pages/dashboard/MyTickets";
import Profile from "./pages/dashboard/Profile";

// admin layout + pages
import AdminLayout from "./layouts/AdminLayout";
import AdminDashboardHome from "./pages/admin/AdminDashboardHome";
import AllTickets from "./pages/admin/AllTickets";
import Reports from "./pages/admin/Reports";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* AUTH */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* USER DASHBOARD */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="create-ticket" element={<CreateTicket />} />
          <Route path="my-tickets" element={<MyTickets />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        {/* ADMIN DASHBOARD */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardHome />} />
          <Route path="tickets" element={<AllTickets />} />
          <Route path="reports" element={<Reports />} />
        </Route>

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}