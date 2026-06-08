import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/register";

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  const navClass = (path) =>
    location.pathname === path
      ? "text-black bg-[#d7ff5f]"
      : "text-gray-300 hover:text-[#d7ff5f] hover:bg-white/10";

  if (isAuthPage) {
    return null;
  }

  return (
    <nav className="sticky top-0 z-50 bg-[#111111]/95 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link
          to={token ? "/home" : "/"}
          className="flex items-center gap-3"
        >
          <div className="w-11 h-11 rounded-2xl bg-[#d7ff5f] text-black flex items-center justify-center font-black text-xl">
            P
          </div>

          <div>
            <h1 className="text-white font-black text-xl leading-none">
              Pengaduan
            </h1>

            <p className="text-gray-400 text-xs mt-1">
              Public Report System
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-3 font-bold">
          {!token && (
            <>
              <Link
                to="/"
                className={`px-4 py-2 rounded-full transition ${navClass("/")}`}
              >
                Home
              </Link>

              <Link
                to="/laporan-public"
                className={`px-4 py-2 rounded-full transition ${navClass("/laporan-public")}`}
              >
                Laporan Publik
              </Link>

              <Link
                to="/login"
                className={`px-4 py-2 rounded-full transition ${navClass("/login")}`}
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-[#d7ff5f] text-black px-5 py-2 rounded-full font-black hover:scale-105 transition"
              >
                Register
              </Link>
            </>
          )}

          {token && user?.role === "user" && (
            <>
              <Link
                to="/home"
                className={`px-4 py-2 rounded-full transition ${navClass("/home")}`}
              >
                Home
              </Link>

              <Link
                to="/create-laporan"
                className={`px-4 py-2 rounded-full transition ${navClass("/create-laporan")}`}
              >
                Buat Laporan
              </Link>

              <Link
                to="/laporan-public"
                className={`px-4 py-2 rounded-full transition ${navClass("/laporan-public")}`}
              >
                Public
              </Link>

              <Link
                to="/history-laporan"
                className={`px-4 py-2 rounded-full transition ${navClass("/history-laporan")}`}
              >
                History
              </Link>

              <Link
                to="/notification"
                className={`px-4 py-2 rounded-full transition ${navClass("/notification")}`}
              >
                Notifikasi
              </Link>
            </>
          )}

          {token && user?.role === "admin" && (
            <>
              <Link
                to="/admin"
                className={`px-4 py-2 rounded-full transition ${navClass("/admin")}`}
              >
                Admin
              </Link>

              <Link
                to="/laporan-public"
                className={`px-4 py-2 rounded-full transition ${navClass("/laporan-public")}`}
              >
                Public
              </Link>
            </>
          )}

          {token && user?.role === "super_admin" && (
            <>
              <Link
                to="/admin"
                className={`px-4 py-2 rounded-full transition ${navClass("/admin")}`}
              >
                Admin
              </Link>

              <Link
                to="/super-admin"
                className={`px-4 py-2 rounded-full transition ${navClass("/super-admin")}`}
              >
                Super Admin
              </Link>

              <Link
                to="/laporan-public"
                className={`px-4 py-2 rounded-full transition ${navClass("/laporan-public")}`}
              >
                Public
              </Link>
            </>
          )}

          {token && (
            <>
              <Link
                to="/profile"
                className={`px-4 py-2 rounded-full transition ${navClass("/profile")}`}
              >
                Profile
              </Link>

              <button
                onClick={logout}
                className="bg-red-500/15 border border-red-500/30 text-red-400 px-5 py-2 rounded-full hover:bg-red-500 hover:text-white transition font-black"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;