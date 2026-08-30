import { Navigate, Route, Routes } from "react-router-dom";
import AuditBanner from "./components/AuditBanner.jsx";
import Navbar from "./components/Navbar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AdminPanelPage from "./pages/AdminPanelPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";

// The public marketing site (HomePage) and LoginPage own their full layout
// (they render their own header/full-width sections). Only the authenticated
// app screens use the boxed Navbar + <main> shell.
function AppShell({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
    </>
  );
}

export default function App() {
  return (
    <>
      <AuditBanner />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/dashboard"
          element={
            <AppShell>
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            </AppShell>
          }
        />
        <Route
          path="/admin"
          element={
            <AppShell>
              <ProtectedRoute requireAdmin>
                <AdminPanelPage />
              </ProtectedRoute>
            </AppShell>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
