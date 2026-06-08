import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f6f3ee] text-[#111111] overflow-hidden">
      {/* NAVBAR */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link
          to="/"
          className="text-3xl font-black tracking-tight"
        >
          Citizen<span className="text-lime-500">.</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 font-bold text-black/60">
          <a href="#fitur" className="hover:text-black transition">
            Fitur
          </a>

          <a href="#alur" className="hover:text-black transition">
            Alur
          </a>

          <a href="#laporan" className="hover:text-black transition">
            Laporan
          </a>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="px-5 py-3 rounded-full font-black hover:bg-black/5 transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-[#111111] text-[#d7ff5f] px-6 py-3 rounded-full font-black hover:bg-black transition"
          >
            Register
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-3 bg-white border border-black/5 px-5 py-3 rounded-full shadow-sm mb-8">
              <span className="w-3 h-3 rounded-full bg-[#d7ff5f]" />
              <p className="text-sm font-black uppercase tracking-widest text-black/60">
                Sistem Pengaduan Masyarakat
              </p>
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-[0.92] tracking-tight">
              Laporkan
              <span className="block">
                Masalah
              </span>
              <span className="block bg-[#d7ff5f] px-4 py-2 rounded-[2rem] w-fit mt-3">
                Lebih Cepat.
              </span>
            </h1>

            <p className="text-lg text-black/55 mt-8 leading-relaxed max-w-xl font-semibold">
              Platform digital untuk menyampaikan pengaduan
              masyarakat secara mudah, transparan, dan
              terstruktur melalui web dan mobile.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <Link
                to="/register"
                className="bg-[#111111] text-[#d7ff5f] px-8 py-4 rounded-full font-black hover:scale-105 transition shadow-xl"
              >
                Mulai Sekarang
              </Link>

              <Link
                to="/laporan-public"
                className="bg-white border border-black/10 text-[#111111] px-8 py-4 rounded-full font-black hover:bg-black/5 transition"
              >
                Lihat Laporan
              </Link>
            </div>
          </div>

          {/* HERO CARD */}
          <div className="relative">
            <div className="absolute -inset-4 bg-[#d7ff5f]/60 rounded-[3rem] rotate-3" />

            <div className="relative bg-[#111111] rounded-[3rem] p-6 shadow-2xl text-white">
              <div className="bg-white/10 border border-white/10 rounded-[2rem] p-6 mb-5">
                <p className="text-white/40 text-sm font-bold">
                  Live Report Center
                </p>

                <h2 className="text-4xl font-black mt-2">
                  Dashboard
                </h2>

                <div className="grid grid-cols-3 gap-3 mt-6">
                  <div className="bg-white/10 rounded-2xl p-4">
                    <p className="text-white/40 text-xs font-bold">
                      Pending
                    </p>

                    <h3 className="text-3xl font-black text-yellow-300">
                      12
                    </h3>
                  </div>

                  <div className="bg-white/10 rounded-2xl p-4">
                    <p className="text-white/40 text-xs font-bold">
                      Process
                    </p>

                    <h3 className="text-3xl font-black text-blue-300">
                      28
                    </h3>
                  </div>

                  <div className="bg-white/10 rounded-2xl p-4">
                    <p className="text-white/40 text-xs font-bold">
                      Selesai
                    </p>

                    <h3 className="text-3xl font-black text-green-300">
                      64
                    </h3>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  ["Jalan Rusak", "Menunggu verifikasi"],
                  ["Sampah Menumpuk", "Sedang diproses"],
                  ["Lampu Jalan Mati", "Selesai ditangani"],
                ].map((item) => (
                  <div
                    key={item[0]}
                    className="bg-white/10 border border-white/10 rounded-2xl p-4 flex justify-between items-center"
                  >
                    <div>
                      <h3 className="font-black">
                        {item[0]}
                      </h3>

                      <p className="text-white/40 text-sm mt-1">
                        {item[1]}
                      </p>
                    </div>

                    <span className="w-3 h-3 bg-[#d7ff5f] rounded-full" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="fitur"
        className="max-w-7xl mx-auto px-6 py-20"
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-black uppercase tracking-widest text-black/40">
              Features
            </p>

            <h2 className="text-5xl font-black mt-3">
              Fitur Utama
            </h2>
          </div>

          <p className="max-w-xl text-black/55 font-semibold leading-relaxed">
            Sistem dirancang untuk mempermudah masyarakat
            membuat laporan dan membantu admin mengelola data
            secara cepat.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            [
              "01",
              "Buat Laporan",
              "User dapat membuat laporan dengan judul, deskripsi, kategori, lokasi, GPS, dan foto pendukung.",
            ],
            [
              "02",
              "Tracking Status",
              "User dapat memantau status laporan mulai dari pending, process, sampai selesai.",
            ],
            [
              "03",
              "Komentar",
              "User dapat berdiskusi melalui komentar pada detail laporan.",
            ],
            [
              "04",
              "Dashboard Admin",
              "Admin dapat melihat, memverifikasi, dan mengubah status laporan.",
            ],
            [
              "05",
              "Super Admin",
              "Super admin dapat mengelola user, role, dan membuat akun admin baru.",
            ],
            [
              "06",
              "Mobile App",
              "Aplikasi mobile dibuat untuk user agar laporan bisa dibuat langsung dari smartphone.",
            ],
          ].map((item) => (
            <div
              key={item[0]}
              className="bg-white border border-black/5 rounded-[2rem] p-8 shadow-xl hover:-translate-y-2 transition"
            >
              <p className="text-[#111111] bg-[#d7ff5f] w-fit px-4 py-2 rounded-full font-black mb-8">
                {item[0]}
              </p>

              <h3 className="text-2xl font-black mb-4">
                {item[1]}
              </h3>

              <p className="text-black/55 leading-relaxed font-semibold">
                {item[2]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FLOW */}
      <section
        id="alur"
        className="max-w-7xl mx-auto px-6 py-20"
      >
        <div className="bg-[#111111] text-white rounded-[3rem] p-8 md:p-12 shadow-2xl">
          <p className="text-[#d7ff5f] font-black uppercase tracking-widest text-sm">
            How It Works
          </p>

          <h2 className="text-5xl font-black mt-3">
            Alur Sistem
          </h2>

          <div className="grid md:grid-cols-4 gap-5 mt-10">
            {[
              "User membuat akun",
              "User membuat laporan",
              "Admin memverifikasi",
              "Laporan selesai",
            ].map((text, index) => (
              <div
                key={text}
                className="bg-white/10 border border-white/10 rounded-[2rem] p-6"
              >
                <p className="text-5xl font-black text-[#d7ff5f]">
                  {String(index + 1).padStart(2, "0")}
                </p>

                <h3 className="text-xl font-black mt-8">
                  {text}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        id="laporan"
        className="max-w-7xl mx-auto px-6 py-20"
      >
        <div className="bg-[#d7ff5f] rounded-[3rem] p-10 md:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 shadow-xl">
          <div>
            <h2 className="text-5xl font-black leading-tight">
              Siap membuat laporan?
            </h2>

            <p className="text-black/60 font-semibold mt-4 max-w-xl">
              Daftar sekarang dan bantu lingkungan sekitar
              menjadi lebih tertib dan terpantau.
            </p>
          </div>

          <Link
            to="/register"
            className="bg-[#111111] text-[#d7ff5f] px-8 py-4 rounded-full font-black text-center hover:scale-105 transition"
          >
            Register Sekarang
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="max-w-7xl mx-auto px-6 py-10 border-t border-black/10">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <h2 className="text-3xl font-black">
            Citizen<span className="text-lime-500">.</span>
          </h2>

          <p className="text-black/50 font-semibold">
            © 2026 Sistem Pengaduan Masyarakat.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;