import {
  Link,
} from "react-router-dom";

import {
  useEffect,
  useState,
} from "react";

function Navbar() {

  const token =
    localStorage.getItem("token");

  const [darkMode, setDarkMode] =
    useState(false);

  useEffect(() => {

    if (darkMode) {

      document.documentElement.classList.add(
        "dark"
      );

    } else {

      document.documentElement.classList.remove(
        "dark"
      );

    }

  }, [darkMode]);

  const logout = () => {

    localStorage.removeItem("token");

    window.location.href = "/login";
  };

  return (
    <div className="bg-blue-600 dark:bg-gray-800 text-white px-6 py-4 flex justify-between items-center">

      <h1 className="font-bold text-xl">
        Pengaduan Masyarakat
      </h1>

      <div className="flex gap-4 items-center">

        <Link to="/">
          Home
        </Link>

        {token && (
          <>
            <Link to="/create-laporan">
              Buat Laporan
            </Link>

            <Link to="/admin">
              Admin
            </Link>

            <button
              onClick={logout}
            >
              Logout
            </button>
          </>
        )}

        {!token && (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>
          </>
        )}

        {/* DARK MODE BUTTON */}
        <button
          onClick={() =>
            setDarkMode(!darkMode)
          }
          className="bg-white text-black px-4 py-2 rounded-xl"
        >
          {darkMode
            ? "Light"
            : "Dark"}
        </button>

      </div>
    </div>
  );
}

export default Navbar;