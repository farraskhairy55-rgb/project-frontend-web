import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import CreateLaporan from "./pages/CreateLaporan";
import DetailLaporan from "./pages/DetailLaporan";
import Navbar from "./components/Navbar";
import Admin from "./pages/Admin";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/create-laporan"
          element={<CreateLaporan />}
        />

        <Route
          path="/laporan/:id"
          element={<DetailLaporan />}
        />

        <Route
          path="/admin"
          element={<Admin />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;