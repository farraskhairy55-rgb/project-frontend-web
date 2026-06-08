import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await api.post(
        "/auth/login",
        {
          email,
          password,
        }
      );

      const user = response.data.user;
      const token = response.data.token;

      if (!token || !user) {
        alert("Response login tidak valid");
        return;
      }

      localStorage.setItem("token", token);

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      alert("Login berhasil");

      if (user.role === "super_admin") {
        navigate("/super-admin");
      } else if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/home");
      }
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Login gagal"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f3ee] flex items-center justify-center p-6 overflow-hidden">
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#d7ff5f]/40 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-black/20 rounded-full blur-3xl" />

      <div className="relative w-full max-w-6xl grid lg:grid-cols-2 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-black/5">
        <div className="hidden lg:flex bg-[#111111] text-white p-12 flex-col justify-between relative overflow-hidden">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#d7ff5f]/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />

          <div className="relative">
            <div className="w-14 h-14 bg-[#d7ff5f] text-black rounded-2xl flex items-center justify-center font-black text-2xl mb-10">
              P
            </div>

            <h1 className="text-6xl font-black leading-[0.9] tracking-tight">
              Public
              <br />
              Report
              <br />
              System.
            </h1>

            <p className="text-white/55 mt-8 leading-relaxed text-lg">
              Masuk ke dashboard untuk membuat laporan,
              memantau status, melihat detail pengaduan,
              dan mengelola data masyarakat.
            </p>
          </div>

          <div className="relative grid grid-cols-3 gap-4">
            <div className="bg-white/10 border border-white/10 rounded-3xl p-5">
              <p className="text-3xl font-black text-[#d7ff5f]">
                24/7
              </p>

              <p className="text-white/45 text-sm mt-2">
                Access
              </p>
            </div>

            <div className="bg-white/10 border border-white/10 rounded-3xl p-5">
              <p className="text-3xl font-black text-[#d7ff5f]">
                GPS
              </p>

              <p className="text-white/45 text-sm mt-2">
                Maps
              </p>
            </div>

            <div className="bg-white/10 border border-white/10 rounded-3xl p-5">
              <p className="text-3xl font-black text-[#d7ff5f]">
                PDF
              </p>

              <p className="text-white/45 text-sm mt-2">
                Export
              </p>
            </div>
          </div>
        </div>

        <div className="p-8 md:p-14 flex flex-col justify-center">
          <div className="mb-10">
            <Link
              to="/"
              className="inline-flex items-center gap-3 mb-8"
            >
              <div className="w-11 h-11 bg-[#111111] text-[#d7ff5f] rounded-2xl flex items-center justify-center font-black">
                P
              </div>

              <div>
                <h2 className="font-black text-xl text-[#111111]">
                  Pengaduan
                </h2>

                <p className="text-xs text-gray-400">
                  Public Report System
                </p>
              </div>
            </Link>

            <p className="text-sm font-black text-gray-400 uppercase tracking-widest">
              Welcome back
            </p>

            <h1 className="text-5xl font-black mt-3 text-[#111111] tracking-tight">
              Masuk Akun
            </h1>

            <p className="text-gray-500 mt-4 leading-relaxed">
              Login untuk melanjutkan ke halaman sesuai
              role akun kamu.
            </p>
          </div>

          <form
            onSubmit={handleLogin}
            className="space-y-5"
          >
            <div>
              <label className="block mb-2 font-black text-[#111111]">
                Email
              </label>

              <input
                type="email"
                placeholder="nama@email.com"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                className="w-full bg-[#f6f3ee] border border-black/10 p-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#d7ff5f]/50 font-semibold"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-black text-[#111111]">
                Password
              </label>

              <input
                type="password"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                className="w-full bg-[#f6f3ee] border border-black/10 p-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#d7ff5f]/50 font-semibold"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#111111] hover:bg-black text-[#d7ff5f] p-4 rounded-2xl font-black transition shadow-xl disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading
                ? "Loading..."
                : "Login Sekarang"}
            </button>
          </form>

          <p className="text-center mt-8 text-gray-500 font-semibold">
            Belum punya akun?

            <Link
              to="/register"
              className="text-[#111111] font-black ml-2 underline decoration-[#d7ff5f] decoration-4 underline-offset-4"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;