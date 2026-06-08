import {
  useEffect,
  useState,
} from "react";

import {
  Link,
} from "react-router-dom";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import api from "../services/api";

function Admin() {
  const [laporan, setLaporan] =
    useState([]);

  const [statistik, setStatistik] =
    useState({});

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const getLaporan = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const response = await api.get(
        "/laporan/admin/all",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLaporan(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const getStatistik = async () => {
    try {
      const response = await api.get(
        "/laporan/statistik/data"
      );

      setStatistik(response.data);
    } catch (error) {
      console.log(error);
    }
  };

    const deleteLaporan = async (id) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus laporan ini?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      const response = await api.delete(
        `/laporan/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(
        response.data?.message ||
          "Laporan berhasil dihapus"
      );

      setLaporan((prev) =>
        prev.filter(
          (item) => Number(item.id) !== Number(id)
        )
      );

      getStatistik();
    } catch (error) {
      console.log(
        "DELETE LAPORAN ERROR:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Gagal menghapus laporan"
      );
    }
  };

  useEffect(() => {
    getLaporan();
    getStatistik();
  }, []);

  const chartData = [
    {
      name: "Pending",
      value: Number(statistik.pending || 0),
    },
    {
      name: "Process",
      value: Number(statistik.process || 0),
    },
    {
      name: "Selesai",
      value: Number(statistik.selesai || 0),
    },
  ];

  const COLORS = [
    "#facc15",
    "#2563eb",
    "#16a34a",
  ];

  const filteredLaporan = laporan.filter(
    (item) => {
      const keyword =
        search.toLowerCase();

      return (
        item.title
          ?.toLowerCase()
          .includes(keyword) ||
        item.description
          ?.toLowerCase()
          .includes(keyword) ||
        item.user_name
          ?.toLowerCase()
          .includes(keyword) ||
        item.category_name
          ?.toLowerCase()
          .includes(keyword) ||
        item.status
          ?.toLowerCase()
          .includes(keyword) ||
        item.location
          ?.toLowerCase()
          .includes(keyword)
      );
    }
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-[#f6f3ee]">
        <h1 className="text-5xl font-black text-[#111111] animate-pulse">
          Loading...
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f3ee] p-6">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="grid lg:grid-cols-12 gap-8 mb-8">
          <div className="lg:col-span-8 bg-[#111111] text-white rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-28 -right-28 w-80 h-80 bg-[#d7ff5f]/20 rounded-full blur-3xl" />

            <div className="relative">
              <p className="text-sm font-black text-[#d7ff5f] uppercase tracking-widest">
                Admin Control
              </p>

              <h1 className="text-5xl md:text-6xl font-black mt-4 leading-tight">
                Dashboard Admin
              </h1>

              <p className="text-white/55 mt-5 max-w-2xl leading-relaxed">
                Kelola semua laporan masyarakat. Admin
                wajib melihat detail laporan terlebih dahulu
                sebelum approve atau menandai selesai.
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#d7ff5f] rounded-[2.5rem] p-8 shadow-xl">
            <p className="text-sm font-black text-black/50 uppercase tracking-widest">
              Total Laporan
            </p>

            <h2 className="text-6xl font-black mt-5">
              {statistik.total || 0}
            </h2>

            <p className="text-black/60 font-semibold mt-4">
              Semua laporan yang masuk ke sistem.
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
              {statistik.total || 0}
            </h2>

            <p className="text-gray-500 mt-3">
              Semua laporan
            </p>
          </div>

          <div className="bg-white rounded-[2rem] p-6 shadow-xl border border-black/5">
            <p className="text-sm font-black text-black/40 uppercase tracking-widest">
              Pending
            </p>

            <h2 className="text-5xl font-black mt-4 text-yellow-500">
              {statistik.pending || 0}
            </h2>

            <p className="text-gray-500 mt-3">
              Menunggu approval
            </p>
          </div>

          <div className="bg-white rounded-[2rem] p-6 shadow-xl border border-black/5">
            <p className="text-sm font-black text-black/40 uppercase tracking-widest">
              Process
            </p>

            <h2 className="text-5xl font-black mt-4 text-blue-600">
              {statistik.process || 0}
            </h2>

            <p className="text-gray-500 mt-3">
              Sedang diproses
            </p>
          </div>

          <div className="bg-white rounded-[2rem] p-6 shadow-xl border border-black/5">
            <p className="text-sm font-black text-black/40 uppercase tracking-widest">
              Selesai
            </p>

            <h2 className="text-5xl font-black mt-4 text-green-600">
              {statistik.selesai || 0}
            </h2>

            <p className="text-gray-500 mt-3">
              Sudah selesai
            </p>
          </div>
        </div>

        {/* CHART */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-[2rem] shadow-xl border border-black/5 p-8">
            <div className="mb-6">
              <p className="text-sm font-black text-black/40 uppercase tracking-widest">
                Chart
              </p>

              <h2 className="text-3xl font-black text-[#111111] mt-2">
                Grafik Status
              </h2>
            </div>

            <div className="w-full h-80">
              <ResponsiveContainer>
                <BarChart data={chartData}>
                  <XAxis dataKey="name" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar
                    dataKey="value"
                    radius={[14, 14, 0, 0]}
                    fill="#111111"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[#111111] text-white rounded-[2rem] shadow-xl p-8 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#d7ff5f]/20 rounded-full blur-3xl" />

            <div className="relative mb-6">
              <p className="text-sm font-black text-[#d7ff5f] uppercase tracking-widest">
                Percentage
              </p>

              <h2 className="text-3xl font-black mt-2">
                Persentase Laporan
              </h2>
            </div>

            <div className="w-full h-80 relative">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={110}
                    label
                  >
                    {chartData.map(
                      (entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={
                            COLORS[
                              index %
                                COLORS.length
                            ]
                          }
                        />
                      )
                    )}
                  </Pie>

                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* SEARCH */}
        <div className="bg-white rounded-[2rem] shadow-xl border border-black/5 p-6 mb-8">
          <label className="block text-sm font-black text-black/40 uppercase tracking-widest mb-2">
            Search Laporan
          </label>

          <input
            type="text"
            placeholder="Cari judul, user, status, lokasi, kategori..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full bg-[#f6f3ee] border border-black/10 p-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#d7ff5f]/50 font-semibold"
          />
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-[2rem] shadow-2xl border border-black/5 overflow-hidden">
          <div className="p-8 border-b border-black/5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-sm font-black text-black/40 uppercase tracking-widest">
                Report Data
              </p>

              <h2 className="text-3xl font-black text-[#111111] mt-2">
                Data Laporan
              </h2>

              <p className="text-gray-500 mt-2">
                Semua laporan masyarakat, termasuk pending.
              </p>
            </div>

            <span className="bg-[#d7ff5f] text-black px-5 py-3 rounded-full font-black">
              {filteredLaporan.length} Data
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#111111] text-white">
                  <th className="text-left p-5">
                    Gambar
                  </th>

                  <th className="text-left p-5">
                    Laporan
                  </th>

                  <th className="text-left p-5">
                    User
                  </th>

                  <th className="text-left p-5">
                    Category
                  </th>

                  <th className="text-left p-5">
                    Tanggal
                  </th>

                  <th className="text-left p-5">
                    Status
                  </th>

                  <th className="text-left p-5">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredLaporan.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-black/5 hover:bg-[#f6f3ee] transition"
                  >
                    <td className="p-5">
                      {item.image ? (
                        <img
                          src={`http://localhost:5000/uploads/${item.image}`}
                          alt={item.title}
                          className="w-28 h-20 rounded-2xl object-cover shadow-md"
                        />
                      ) : (
                        <div className="w-28 h-20 bg-[#111111] rounded-2xl flex items-center justify-center text-white/40 text-sm">
                          No Image
                        </div>
                      )}
                    </td>

                    <td className="p-5 min-w-[280px]">
                      <h3 className="font-black text-lg text-[#111111]">
                        {item.title}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                        {item.description}
                      </p>

                      <p className="text-sm text-gray-500 mt-2">
                        Lokasi:{" "}
                        <span className="font-black text-[#111111]">
                          {item.location || "-"}
                        </span>
                      </p>
                    </td>

                    <td className="p-5 font-bold text-gray-700">
                      {item.user_name}
                    </td>

                    <td className="p-5">
                      <span className="bg-[#d7ff5f] text-black px-4 py-2 rounded-full text-sm font-black">
                        {item.category_name}
                      </span>
                    </td>

                    <td className="p-5 text-gray-600 font-semibold">
                      {item.created_at
                        ? new Date(
                            item.created_at
                          ).toLocaleDateString(
                            "id-ID",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }
                          )
                        : "-"}
                    </td>

                    <td className="p-5">
                      <span
                        className={`px-4 py-2 rounded-full text-sm font-black ${
                          item.status ===
                          "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : item.status ===
                              "process"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="p-5">
                      <div className="flex flex-wrap gap-3">
                        <Link
                          to={`/laporan/${item.id}`}
                          className="bg-[#111111] text-[#d7ff5f] px-5 py-3 rounded-2xl font-black hover:bg-black transition"
                        >
                          Detail
                        </Link>

                        <button
                          onClick={() =>
                            deleteLaporan(item.id)
                          }
                          className="bg-red-500/10 border border-red-500/30 text-red-600 px-5 py-3 rounded-2xl font-black hover:bg-red-500 hover:text-white transition"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredLaporan.length === 0 && (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-[#111111] text-[#d7ff5f] rounded-3xl flex items-center justify-center text-4xl mx-auto mb-6">
                !
              </div>

              <h1 className="text-3xl font-black text-gray-400">
                Belum ada laporan
              </h1>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Admin;