import { useEffect, useState } from "react";
import api from "../services/api";

function SuperAdmin() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const [adminName, setAdminName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");

  const getUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsers(res.data);
    } catch (error) {
      console.log(error);
      alert("Gagal mengambil data user");
    }
  };

  const createAdmin = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await api.post(
        "/users/admin/create",
        {
          name: adminName,
          email: adminEmail,
          password: adminPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Akun admin berhasil dibuat");

      setAdminName("");
      setAdminEmail("");
      setAdminPassword("");

      getUsers();
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Gagal membuat admin"
      );
    }
  };

  const updateRole = async (id, role) => {
    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/users/${id}`,
        { role },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Role berhasil diubah");
      getUsers();
    } catch (error) {
      console.log(error);
      alert("Gagal ubah role");
    }
  };

    const deleteUser = async (id) => {
    const loginUser = JSON.parse(
      localStorage.getItem("user") || "null"
    );

    if (Number(id) === Number(loginUser?.id)) {
      alert("Tidak bisa menghapus akun sendiri");
      return;
    }

    const confirmDelete = confirm(
      "Yakin ingin hapus user ini?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await api.delete(`/users/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("User berhasil dihapus");
      getUsers();
        } catch (error) {
      console.log(
        "DELETE USER ERROR:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Gagal hapus user"
      );
    }
  };

  const filteredUsers = users.filter((user) => {
    const keyword = search.toLowerCase();

    return (
      user.name?.toLowerCase().includes(keyword) ||
      user.email?.toLowerCase().includes(keyword) ||
      user.role?.toLowerCase().includes(keyword)
    );
  });

  const totalAdmin = users.filter(
    (user) => user.role === "admin"
  ).length;

  const totalSuperAdmin = users.filter(
    (user) => user.role === "super_admin"
  ).length;

  const totalUser = users.filter(
    (user) => user.role === "user"
  ).length;

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="min-h-screen bg-[#f6f3ee] p-6">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="grid lg:grid-cols-12 gap-8 mb-8">
          <div className="lg:col-span-8 bg-[#111111] text-white rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-28 -right-28 w-80 h-80 bg-[#d7ff5f]/20 rounded-full blur-3xl" />

            <div className="relative">
              <p className="text-sm font-black text-[#d7ff5f] uppercase tracking-widest">
                Super Admin Control
              </p>

              <h1 className="text-5xl md:text-6xl font-black mt-4 leading-tight">
                Dashboard Super Admin
              </h1>

              <p className="text-white/55 mt-5 max-w-2xl leading-relaxed">
                Kelola user, role, dan akses sistem.
                Super admin bisa membuat akun admin baru,
                mengubah role, dan menghapus user.
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#d7ff5f] rounded-[2.5rem] p-8 shadow-xl">
            <p className="text-sm font-black text-black/50 uppercase tracking-widest">
              Total Users
            </p>

            <h2 className="text-6xl font-black mt-5">
              {users.length}
            </h2>

            <p className="text-black/60 font-semibold mt-4">
              Semua akun yang terdaftar di sistem.
            </p>
          </div>
        </div>

        {/* STATS */}
        <div className="grid md:grid-cols-4 gap-5 mb-8">
          <div className="bg-white rounded-[2rem] p-6 shadow-xl border border-black/5">
            <p className="text-sm font-black text-black/40 uppercase tracking-widest">
              Total
            </p>

            <h2 className="text-5xl font-black mt-4 text-[#111111]">
              {users.length}
            </h2>

            <p className="text-gray-500 mt-3">
              Semua akun
            </p>
          </div>

          <div className="bg-white rounded-[2rem] p-6 shadow-xl border border-black/5">
            <p className="text-sm font-black text-black/40 uppercase tracking-widest">
              User
            </p>

            <h2 className="text-5xl font-black mt-4 text-green-600">
              {totalUser}
            </h2>

            <p className="text-gray-500 mt-3">
              Akun masyarakat
            </p>
          </div>

          <div className="bg-white rounded-[2rem] p-6 shadow-xl border border-black/5">
            <p className="text-sm font-black text-black/40 uppercase tracking-widest">
              Admin
            </p>

            <h2 className="text-5xl font-black mt-4 text-blue-600">
              {totalAdmin}
            </h2>

            <p className="text-gray-500 mt-3">
              Pengelola laporan
            </p>
          </div>

          <div className="bg-white rounded-[2rem] p-6 shadow-xl border border-black/5">
            <p className="text-sm font-black text-black/40 uppercase tracking-widest">
              Super
            </p>

            <h2 className="text-5xl font-black mt-4 text-purple-600">
              {totalSuperAdmin}
            </h2>

            <p className="text-gray-500 mt-3">
              Akses tertinggi
            </p>
          </div>
        </div>

        {/* CREATE ADMIN */}
        <div className="grid lg:grid-cols-12 gap-8 mb-8">
          <div className="lg:col-span-4 bg-[#111111] text-white rounded-[2rem] p-8 shadow-xl relative overflow-hidden">
            <div className="absolute -bottom-28 -right-28 w-72 h-72 bg-[#d7ff5f]/20 rounded-full blur-3xl" />

            <div className="relative">
              <p className="text-sm font-black text-[#d7ff5f] uppercase tracking-widest">
                Create Access
              </p>

              <h2 className="text-4xl font-black mt-4 leading-tight">
                Buat akun admin baru.
              </h2>

              <p className="text-white/50 mt-5 leading-relaxed">
                Akun admin dapat mengelola laporan,
                melihat detail laporan, dan mengubah status
                laporan masyarakat.
              </p>
            </div>
          </div>

          <form
            onSubmit={createAdmin}
            className="lg:col-span-8 bg-white rounded-[2rem] shadow-xl border border-black/5 p-8"
          >
            <div className="mb-6">
              <p className="text-sm font-black text-black/40 uppercase tracking-widest">
                Admin Account
              </p>

              <h2 className="text-3xl font-black text-[#111111] mt-2">
                Form Buat Admin
              </h2>
            </div>

            <div className="grid md:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Nama admin"
                value={adminName}
                onChange={(e) =>
                  setAdminName(e.target.value)
                }
                className="bg-[#f6f3ee] border border-black/10 p-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#d7ff5f]/50 font-semibold"
                required
              />

              <input
                type="email"
                placeholder="Email admin"
                value={adminEmail}
                onChange={(e) =>
                  setAdminEmail(e.target.value)
                }
                className="bg-[#f6f3ee] border border-black/10 p-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#d7ff5f]/50 font-semibold"
                required
              />

              <input
                type="password"
                placeholder="Password admin"
                value={adminPassword}
                onChange={(e) =>
                  setAdminPassword(e.target.value)
                }
                className="bg-[#f6f3ee] border border-black/10 p-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#d7ff5f]/50 font-semibold"
                required
              />

              <button
                type="submit"
                className="bg-[#111111] text-[#d7ff5f] rounded-2xl font-black hover:bg-black transition shadow-lg"
              >
                Buat Admin
              </button>
            </div>
          </form>
        </div>

        {/* USER TABLE */}
        <div className="bg-white rounded-[2rem] shadow-2xl border border-black/5 overflow-hidden">
          <div className="p-8 border-b border-black/5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-sm font-black text-black/40 uppercase tracking-widest">
                User Management
              </p>

              <h2 className="text-3xl font-black text-[#111111] mt-2">
                Data Users
              </h2>

              <p className="text-gray-500 mt-2">
                Kelola semua pengguna yang terdaftar.
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-3">
              <span className="bg-[#d7ff5f] text-black px-5 py-3 rounded-full font-black text-center">
                {filteredUsers.length} Data
              </span>

              <input
                type="text"
                placeholder="Cari nama, email, role..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                className="bg-[#f6f3ee] border border-black/10 px-5 py-3 rounded-full w-full md:w-80 focus:outline-none focus:ring-4 focus:ring-[#d7ff5f]/50 font-semibold"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#111111] text-white">
                  <th className="text-left p-5">
                    User
                  </th>

                  <th className="text-left p-5">
                    Email
                  </th>

                  <th className="text-left p-5">
                    Role
                  </th>

                  <th className="text-left p-5">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-black/5 hover:bg-[#f6f3ee] transition"
                  >
                    <td className="p-5">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#111111] text-[#d7ff5f] flex items-center justify-center font-black text-lg">
                          {user.name
                            ?.charAt(0)
                            ?.toUpperCase()}
                        </div>

                        <div>
                          <h3 className="font-black text-[#111111]">
                            {user.name}
                          </h3>

                          <p className="text-sm text-gray-500 font-semibold">
                            ID: {user.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="p-5 text-gray-700 font-semibold">
                      {user.email}
                    </td>

                    <td className="p-5">
                      <select
                        value={user.role}
                        onChange={(e) =>
                          updateRole(
                            user.id,
                            e.target.value
                          )
                        }
                        className={`border px-4 py-3 rounded-2xl font-black focus:outline-none ${
                          user.role === "super_admin"
                            ? "bg-purple-100 text-purple-700 border-purple-200"
                            : user.role === "admin"
                            ? "bg-blue-100 text-blue-700 border-blue-200"
                            : "bg-green-100 text-green-700 border-green-200"
                        }`}
                      >
                        <option value="user">
                          user
                        </option>

                        <option value="admin">
                          admin
                        </option>

                        <option value="super_admin">
                          super_admin
                        </option>
                      </select>
                    </td>

                    <td className="p-5">
                      <button
                        onClick={() =>
                          deleteUser(user.id)
                        }
                        className="bg-red-500/10 border border-red-500/30 text-red-600 px-5 py-3 rounded-2xl font-black hover:bg-red-500 hover:text-white transition"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredUsers.length === 0 && (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-[#111111] text-[#d7ff5f] rounded-3xl flex items-center justify-center text-4xl mx-auto mb-6">
                !
              </div>

              <h2 className="text-3xl font-black text-gray-400">
                User tidak ditemukan
              </h2>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SuperAdmin;