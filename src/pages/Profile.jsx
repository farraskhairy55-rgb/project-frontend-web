import { useEffect, useState } from "react";
import api from "../services/api";

function Profile() {
  const [user, setUser] = useState({});
  const [name, setName] = useState("");

  const getProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get(
        "/users/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser(response.data);
      setName(response.data.name);
    } catch (error) {
      console.log(error);
    }
  };

  const updateProfile = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await api.put(
        "/users/profile",
        { name },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedUser = {
        ...user,
        name,
      };

      localStorage.setItem(
        "user",
        JSON.stringify(updatedUser)
      );

      setUser(updatedUser);

      alert("Profile berhasil diupdate");
    } catch (error) {
      console.log(error);
      alert("Gagal update profile");
    }
  };

  useEffect(() => {
    getProfile();
  }, []);

  return (
    <div className="min-h-screen bg-[#f6f3ee] p-6">
      <div className="max-w-7xl mx-auto">

        {/* HERO */}
        <div className="grid lg:grid-cols-12 gap-8 mb-8">

          <div className="lg:col-span-8 bg-[#111111] rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">

            <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#d7ff5f]/20 blur-3xl rounded-full" />

            <div className="relative flex flex-col md:flex-row items-center gap-8">

              <div className="w-32 h-32 rounded-[2rem] bg-[#d7ff5f] text-black flex items-center justify-center text-6xl font-black shadow-xl">
                {user?.name?.charAt(0)?.toUpperCase()}
              </div>

              <div>
                <p className="uppercase tracking-[4px] text-[#d7ff5f] text-sm font-black">
                  User Profile
                </p>

                <h1 className="text-5xl font-black mt-3">
                  {user?.name}
                </h1>

                <p className="text-white/60 mt-3 text-lg">
                  {user?.email}
                </p>

                <span className="inline-flex mt-5 px-5 py-3 rounded-full bg-white/10 border border-white/10 font-black">
                  {user?.role}
                </span>
              </div>

            </div>

          </div>

          <div className="lg:col-span-4 bg-[#d7ff5f] rounded-[2.5rem] p-8 shadow-xl">

            <p className="uppercase tracking-[4px] text-sm font-black text-black/50">
              Account Status
            </p>

            <h2 className="text-5xl font-black text-black mt-4">
              Active
            </h2>

            <p className="text-black/60 mt-4 font-semibold">
              Akun aktif dan memiliki akses ke seluruh fitur sistem.
            </p>

          </div>

        </div>

        {/* INFO */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">

          <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-black/5">
            <p className="uppercase tracking-[3px] text-xs font-black text-black/40">
              Full Name
            </p>

            <h2 className="text-2xl font-black mt-4 text-[#111111]">
              {user?.name}
            </h2>
          </div>

          <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-black/5">
            <p className="uppercase tracking-[3px] text-xs font-black text-black/40">
              Email Address
            </p>

            <h2 className="text-lg font-black mt-4 text-[#111111] break-all">
              {user?.email}
            </h2>
          </div>

          <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-black/5">
            <p className="uppercase tracking-[3px] text-xs font-black text-black/40">
              Access Role
            </p>

            <h2 className="text-2xl font-black mt-4 text-[#111111]">
              {user?.role}
            </h2>
          </div>

        </div>

        {/* EDIT PROFILE */}
        <div className="bg-white rounded-[2rem] shadow-2xl border border-black/5 overflow-hidden">

          <div className="p-8 border-b border-black/5">

            <p className="uppercase tracking-[4px] text-xs font-black text-black/40">
              Profile Settings
            </p>

            <h2 className="text-4xl font-black text-[#111111] mt-3">
              Edit Profile
            </h2>

            <p className="text-gray-500 mt-3">
              Perbarui informasi akun Anda.
            </p>

          </div>

          <form
            onSubmit={updateProfile}
            className="p-8"
          >

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="block text-sm font-black uppercase tracking-[3px] text-black/50 mb-3">
                  Nama Lengkap
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  className="w-full bg-[#f6f3ee] border border-black/10 rounded-2xl p-5 focus:outline-none focus:ring-4 focus:ring-[#d7ff5f]/50"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-black uppercase tracking-[3px] text-black/50 mb-3">
                  Email
                </label>

                <input
                  type="email"
                  value={user?.email || ""}
                  disabled
                  className="w-full bg-gray-100 border border-black/10 rounded-2xl p-5 text-gray-500"
                />
              </div>

            </div>

            <button
              type="submit"
              className="mt-8 bg-[#111111] text-[#d7ff5f] px-8 py-4 rounded-2xl font-black hover:bg-black transition shadow-lg"
            >
              Simpan Perubahan
            </button>

          </form>

        </div>

      </div>
    </div>
  );
}

export default Profile;