import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Navbar from "./components/Navbar";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import CreateLaporan from "./pages/CreateLaporan";
import DetailLaporan from "./pages/DetailLaporan";
import Admin from "./pages/Admin";
import SuperAdmin from "./pages/SuperAdmin";
import Profile from "./pages/Profile";
import LaporanPublic from "./pages/LaporanPublic";
import HistoryLaporan from "./pages/HistoryLaporan";
import Notification from "./pages/Notification";

function ProtectedRoute({
  children,
  allowedRoles,
}) {
  const token = localStorage.getItem("token");

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (
    allowedRoles &&
    !allowedRoles.includes(user?.role)
  ) {
    return <Navigate to="/home" replace />;
  }

  return children;
}

function PublicRoute({ children }) {
  const token = localStorage.getItem("token");

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  if (token && user?.role === "admin") {
    return <Navigate to="/admin" replace />;
  }

  if (token && user?.role === "super_admin") {
    return <Navigate to="/super-admin" replace />;
  }

  if (token && user?.role === "user") {
    return <Navigate to="/home" replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <PublicRoute>
              <LandingPage />
            </PublicRoute>
          }
        />

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/laporan-public"
          element={<LaporanPublic />}
        />

        <Route
          path="/laporan/:id"
          element={<DetailLaporan />}
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-laporan"
          element={
            <ProtectedRoute
              allowedRoles={["user"]}
            >
              <CreateLaporan />
            </ProtectedRoute>
          }
        />

        <Route
          path="/history-laporan"
          element={
            <ProtectedRoute
              allowedRoles={["user"]}
            >
              <HistoryLaporan />
            </ProtectedRoute>
          }
        />

        <Route
          path="/notification"
          element={
            <ProtectedRoute
              allowedRoles={["user"]}
            >
              <Notification />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute
              allowedRoles={[
                "admin",
                "super_admin",
              ]}
            >
              <Admin />
            </ProtectedRoute>
          }
        />

        <Route
          path="/super-admin"
          element={
            <ProtectedRoute
              allowedRoles={["super_admin"]}
            >
              <SuperAdmin />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;