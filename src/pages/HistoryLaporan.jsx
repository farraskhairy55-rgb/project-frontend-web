import {
  useEffect,
  useState,
} from "react";

import {
  Link,
} from "react-router-dom";

import api from "../services/api";

function HistoryLaporan() {
  const [laporan, setLaporan] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const getHistory = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const res = await api.get(
        "/laporan/my/history",
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      setLaporan(res.data);
    } catch (error) {
      console.log(error);
      alert(
        "Gagal mengambil history laporan"
      );
    }
  };

  useEffect(() => {
    getHistory();
  }, []);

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
        item.location
          ?.toLowerCase()
          .includes(keyword) ||
        item.status
          ?.toLowerCase()
          .includes(keyword) ||
        item.category_name
          ?.toLowerCase()
          .includes(keyword)
      );
    }
  );

  const pendingCount = laporan.filter(
    (item) => item.status === "pending"
  ).length;

  const processCount = laporan.filter(
    (item) => item.status === "process"
  ).length;

  const selesaiCount = laporan.filter(
    (item) => item.status === "selesai"
  ).length;

  return (
    <div className="min-h-screen bg-[#f6f3ee] p-6">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="grid lg:grid-cols-12 gap-8 mb-8">
          <div className="lg:col-span-8 bg-[#111111] text-white rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-28 -right-28 w-80 h-80 bg-[#d7ff5f]/20 rounded-full blur-3xl" />

            <div className="relative">
              <p className="text-sm font-black text-[#d7ff5f] uppercase tracking-widest">
                My Reports
              </p>

              <h1 className="text-5xl md:text-6xl font-black mt-4 leading-tight">
                History Laporan
              </h1>

              <p className="text-white/55 mt-5 max-w-2xl leading-relaxed">
                Semua laporan yang pernah kamu buat akan
                tersimpan di sini. Pantau status laporan
                dari pending, process, sampai selesai.
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#d7ff5f] rounded-[2.5rem] p-8 shadow-xl">
            <p className="text-sm font-black text-black/50 uppercase tracking-widest">
              Total History
            </p>

            <h2 className="text-6xl font-black mt-5">
              {laporan.length}
            </h2>

            <p className="text-black/60 font-semibold mt-4">
              Laporan yang pernah kamu kirim.
            </p>
          </div>
        </div>

        {/* STATS */}
        <div className="grid md:grid-cols-3 gap-5 mb-8">
          <div className="bg-white rounded-[2rem] p-6 shadow-xl border border-black/5">
            <p className="text-sm font-black text-black/40 uppercase tracking-widest">
              Pending
            </p>

            <h2 className="text-5xl font-black mt-4 text-[#111111]">
              {pendingCount}
            </h2>

            <p className="text-gray-500 mt-3">
              Menunggu persetujuan admin.
            </p>
          </div>

          <div className="bg-white rounded-[2rem] p-6 shadow-xl border border-black/5">
            <p className="text-sm font-black text-black/40 uppercase tracking-widest">
              Process
            </p>

            <h2 className="text-5xl font-black mt-4 text-[#111111]">
              {processCount}
            </h2>

            <p className="text-gray-500 mt-3">
              Laporan sedang diproses.
            </p>
          </div>

          <div className="bg-white rounded-[2rem] p-6 shadow-xl border border-black/5">
            <p className="text-sm font-black text-black/40 uppercase tracking-widest">
              Selesai
            </p>

            <h2 className="text-5xl font-black mt-4 text-[#111111]">
              {selesaiCount}
            </h2>

            <p className="text-gray-500 mt-3">
              Laporan sudah selesai.
            </p>
          </div>
        </div>

        {/* SEARCH */}
        <div className="bg-white rounded-[2rem] p-6 shadow-xl border border-black/5 mb-8">
          <label className="block text-sm font-black text-black/40 uppercase tracking-widest mb-2">
            Search History
          </label>

          <input
            type="text"
            placeholder="Cari judul, lokasi, status, kategori..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full bg-[#f6f3ee] border border-black/10 p-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#d7ff5f]/50 font-semibold"
          />
        </div>

        {/* LIST */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-7">
          {filteredLaporan.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-[2rem] shadow-xl border border-black/5 overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition"
            >
              <div className="relative">
                {item.image ? (
                  <img
                    src={`http://localhost:5000/uploads/${item.image}`}
                    alt={item.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
                  />
                ) : (
                  <div className="w-full h-64 bg-[#111111] flex items-center justify-center text-white/40">
                    No Image
                  </div>
                )}

                <div className="absolute top-5 left-5 right-5 flex justify-between gap-3">
                  <span className="bg-[#d7ff5f] text-black px-4 py-2 rounded-full text-sm font-black shadow-lg">
                    {item.category_name}
                  </span>

                  <span
                    className={`px-4 py-2 rounded-full text-sm font-black shadow-lg ${
                      item.status === "pending"
                        ? "bg-yellow-400 text-black"
                        : item.status ===
                          "process"
                        ? "bg-blue-500 text-white"
                        : "bg-green-500 text-white"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h2 className="text-2xl font-black text-[#111111] leading-tight line-clamp-2">
                  {item.title}
                </h2>

                <p className="text-gray-500 mt-3 line-clamp-3 leading-relaxed">
                  {item.description}
                </p>

                <div className="grid grid-cols-2 gap-3 mt-6">
                  <div className="bg-[#f6f3ee] rounded-2xl p-4">
                    <p className="text-xs font-black text-black/35 uppercase">
                      Lokasi
                    </p>

                    <p className="font-black text-[#111111] mt-2 line-clamp-1">
                      {item.location || "-"}
                    </p>
                  </div>

                  <div className="bg-[#f6f3ee] rounded-2xl p-4">
                    <p className="text-xs font-black text-black/35 uppercase">
                      Tanggal
                    </p>

                    <p className="font-black text-[#111111] mt-2">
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
                    </p>
                  </div>
                </div>

                {item.status === "pending" && (
                  <div className="mt-5 bg-yellow-100 border border-yellow-300 text-yellow-800 p-4 rounded-2xl font-black">
                    Menunggu approval admin
                  </div>
                )}

                {item.status === "process" && (
                  <div className="mt-5 bg-blue-100 border border-blue-300 text-blue-800 p-4 rounded-2xl font-black">
                    Laporan sedang diproses
                  </div>
                )}

                {item.status === "selesai" && (
                  <div className="mt-5 bg-green-100 border border-green-300 text-green-800 p-4 rounded-2xl font-black">
                    Laporan sudah selesai
                  </div>
                )}

                <Link
                  to={`/laporan/${item.id}`}
                  className="block text-center mt-5 bg-[#111111] text-[#d7ff5f] py-4 rounded-2xl font-black hover:bg-black transition"
                >
                  Lihat Detail
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY */}
        {filteredLaporan.length === 0 && (
          <div className="bg-white rounded-[2rem] shadow-xl border border-black/5 p-16 text-center mt-8">
            <div className="w-20 h-20 bg-[#111111] text-[#d7ff5f] rounded-3xl flex items-center justify-center text-4xl mx-auto mb-6">
              !
            </div>

            <h2 className="text-3xl font-black text-[#111111]">
              History tidak ditemukan
            </h2>

            <p className="text-gray-500 mt-3">
              Coba ubah kata kunci pencarian kamu.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default HistoryLaporan;