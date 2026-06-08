import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function LaporanPublic() {
  const [laporan, setLaporan] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] =
    useState("all");

  const getLaporan = async () => {
    try {
      const res = await api.get("/laporan");
      setLaporan(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredLaporan = laporan.filter(
    (item) => {
      const keyword =
        search.toLowerCase();

      const matchSearch =
        item.title
          ?.toLowerCase()
          .includes(keyword) ||
        item.description
          ?.toLowerCase()
          .includes(keyword) ||
        item.location
          ?.toLowerCase()
          .includes(keyword) ||
        item.category_name
          ?.toLowerCase()
          .includes(keyword);

      const matchCategory =
        category === "all" ||
        item.category_name === category;

      return matchSearch && matchCategory;
    }
  );

  const categories = [
    "all",
    ...new Set(
      laporan.map(
        (item) => item.category_name
      )
    ),
  ];

  useEffect(() => {
    getLaporan();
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
                Public Reports
              </p>

              <h1 className="text-5xl md:text-6xl font-black mt-4 leading-tight">
                Laporan Publik
              </h1>

              <p className="text-white/55 mt-5 max-w-2xl leading-relaxed">
                Semua laporan yang sudah disetujui admin
                akan tampil di halaman ini dan bisa dilihat
                oleh user lain.
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#d7ff5f] rounded-[2.5rem] p-8 shadow-xl">
            <p className="text-sm font-black text-black/50 uppercase tracking-widest">
              Total Public
            </p>

            <h2 className="text-6xl font-black mt-5">
              {laporan.length}
            </h2>

            <p className="text-black/60 font-semibold mt-4">
              Laporan sudah dipublikasikan.
            </p>
          </div>
        </div>

        {/* FILTER */}
        <div className="bg-white rounded-[2rem] shadow-xl border border-black/5 p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-black text-black/40 uppercase tracking-widest mb-2">
                Search
              </label>

              <input
                type="text"
                placeholder="Cari judul, lokasi, deskripsi, kategori..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                className="w-full bg-[#f6f3ee] border border-black/10 p-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#d7ff5f]/50 font-semibold"
              />
            </div>

            <div className="lg:w-80">
              <label className="block text-sm font-black text-black/40 uppercase tracking-widest mb-2">
                Category
              </label>

              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value)
                }
                className="w-full bg-[#f6f3ee] border border-black/10 p-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#d7ff5f]/50 font-semibold"
              >
                {categories.map((item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item === "all"
                      ? "Semua Category"
                      : item}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* GRID */}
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

                  <span className="bg-black/70 text-white backdrop-blur-xl px-4 py-2 rounded-full text-sm font-black">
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

                <div className="flex gap-3 mt-6">
                  {item.latitude &&
                    item.longitude && (
                      <a
                        href={`https://www.google.com/maps?q=${item.latitude},${item.longitude}`}
                        target="_blank"
                        className="flex-1 text-center bg-[#111111] text-[#d7ff5f] px-4 py-3 rounded-2xl font-black hover:bg-black transition"
                      >
                        Maps
                      </a>
                    )}

                  <Link
                    to={`/laporan/${item.id}`}
                    className="flex-1 text-center bg-[#d7ff5f] text-black px-4 py-3 rounded-2xl font-black hover:bg-[#c9f24e] transition"
                  >
                    Detail
                  </Link>
                </div>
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
              Laporan tidak ditemukan
            </h2>

            <p className="text-gray-500 mt-3">
              Coba ubah kata kunci pencarian atau pilih
              kategori lain.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default LaporanPublic;