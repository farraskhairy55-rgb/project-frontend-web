import { Link } from "react-router-dom";

function Home() {
  const token = localStorage.getItem("token");

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const isUser = user?.role === "user";
  const isAdmin = user?.role === "admin";
  const isSuperAdmin =
    user?.role === "super_admin";

  return (
    <div className="min-h-screen bg-[#f6f3ee] text-[#171717] overflow-hidden">
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-[#111111] text-white rounded-[2.5rem] p-10 md:p-14 relative overflow-hidden shadow-2xl">
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#d7ff5f]/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-3 bg-white/10 border border-white/10 px-5 py-3 rounded-full mb-10">
                <span className="w-3 h-3 rounded-full bg-[#d7ff5f]" />

                <p className="text-sm font-bold text-white/75">
                  Pengaduan masyarakat digital
                </p>
              </div>

              <h1 className="text-6xl md:text-8xl font-black leading-[0.88] tracking-tighter">
                Public
                <br />
                Report
                <br />
                System.
              </h1>

              <p className="max-w-xl text-white/60 text-lg mt-8 leading-relaxed">
                Selamat datang,{" "}
                <span className="text-[#d7ff5f] font-black">
                  {user?.name || "User"}
                </span>
                . Buat laporan, pantau status, buka lokasi
                maps, lihat laporan publik, dan bantu admin
                menyelesaikan masalah masyarakat lebih cepat.
              </p>

              <div className="flex flex-wrap gap-4 mt-10">
                {isUser && (
                  <>
                    <Link
                      to="/create-laporan"
                      className="bg-[#d7ff5f] text-black px-8 py-4 rounded-full font-black hover:scale-105 transition shadow-xl"
                    >
                      + Buat Laporan
                    </Link>

                    <Link
                      to="/laporan-public"
                      className="bg-white/10 border border-white/15 text-white px-8 py-4 rounded-full font-black hover:bg-white/20 transition"
                    >
                      Laporan Public
                    </Link>
                  </>
                )}

                {isAdmin && (
                  <Link
                    to="/admin"
                    className="bg-[#d7ff5f] text-black px-8 py-4 rounded-full font-black hover:scale-105 transition shadow-xl"
                  >
                    Dashboard Admin
                  </Link>
                )}

                {isSuperAdmin && (
                  <Link
                    to="/super-admin"
                    className="bg-[#d7ff5f] text-black px-8 py-4 rounded-full font-black hover:scale-105 transition shadow-xl"
                  >
                    Dashboard Super Admin
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 grid gap-8">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-black/5">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-black text-gray-400 uppercase tracking-widest">
                    Live overview
                  </p>

                  <h2 className="text-4xl font-black mt-3">
                    104
                  </h2>

                  <p className="text-gray-500 mt-2">
                    Total simulasi laporan
                  </p>
                </div>

                <div className="w-16 h-16 rounded-3xl bg-[#111] text-[#d7ff5f] flex items-center justify-center text-3xl">
                  ✦
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-8">
                <div className="bg-[#f6f3ee] rounded-3xl p-4">
                  <p className="text-sm text-gray-500">
                    Pending
                  </p>
                  <h3 className="text-3xl font-black">
                    12
                  </h3>
                </div>

                <div className="bg-[#f6f3ee] rounded-3xl p-4">
                  <p className="text-sm text-gray-500">
                    Process
                  </p>
                  <h3 className="text-3xl font-black">
                    28
                  </h3>
                </div>

                <div className="bg-[#f6f3ee] rounded-3xl p-4">
                  <p className="text-sm text-gray-500">
                    Done
                  </p>
                  <h3 className="text-3xl font-black">
                    64
                  </h3>
                </div>
              </div>
            </div>

            <div className="bg-[#d7ff5f] rounded-[2.5rem] p-8 shadow-xl">
              <p className="font-black text-sm uppercase tracking-widest text-black/50">
                System Flow
              </p>

              <h2 className="text-4xl font-black mt-4 leading-tight">
                Laporan tidak langsung public.
              </h2>

              <p className="mt-4 text-black/60 leading-relaxed">
                Semua laporan baru akan masuk ke history
                user dan menunggu admin approve terlebih
                dahulu.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-8 md:p-10 shadow-xl border border-black/5">
            <div className="flex flex-col md:flex-row justify-between gap-8">
              <div>
                <p className="text-sm font-black text-gray-400 uppercase tracking-widest">
                  Built for clarity
                </p>

                <h2 className="text-5xl font-black mt-4 leading-tight">
                  Semua fitur utama dalam satu sistem.
                </h2>
              </div>

              <p className="text-gray-500 max-w-md leading-relaxed">
                User membuat laporan, admin melihat detail
                dahulu, lalu laporan bisa diproses,
                dipublikasikan, dikomentari, dan diexport.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-5 mt-10">
              {[
                [
                  "01",
                  "GPS Location",
                  "Lokasi laporan bisa dibuka lewat Google Maps.",
                ],
                [
                  "02",
                  "Approval",
                  "Admin wajib cek detail sebelum approve.",
                ],
                [
                  "03",
                  "PDF Export",
                  "Detail laporan bisa diunduh sebagai PDF.",
                ],
              ].map((item) => (
                <div
                  key={item[0]}
                  className="bg-[#f6f3ee] rounded-[2rem] p-6 hover:-translate-y-1 transition"
                >
                  <p className="text-sm font-black text-black/35">
                    {item[0]}
                  </p>

                  <h3 className="text-2xl font-black mt-8">
                    {item[1]}
                  </h3>

                  <p className="text-gray-500 mt-3 leading-relaxed">
                    {item[2]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#111] text-white rounded-[2.5rem] p-8 shadow-xl relative overflow-hidden">
            <div className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full bg-[#d7ff5f]/20 blur-3xl" />

            <p className="text-sm font-black text-white/40 uppercase tracking-widest">
              Role Access
            </p>

            <h2 className="text-4xl font-black mt-4">
              Multi Role
            </h2>

            <div className="space-y-4 mt-8 relative">
              {[
                ["User", "Buat laporan & history"],
                ["Admin", "Approve laporan"],
                ["Super Admin", "Kelola user & admin"],
              ].map((item) => (
                <div
                  key={item[0]}
                  className="bg-white/10 border border-white/10 rounded-3xl p-5"
                >
                  <h3 className="font-black">
                    {item[0]}
                  </h3>

                  <p className="text-white/45 text-sm mt-1">
                    {item[1]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {token && isUser && (
        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="bg-[#111] text-white rounded-[2.5rem] p-8 md:p-10 shadow-2xl">
            <div className="flex flex-col md:flex-row justify-between gap-6 mb-8">
              <div>
                <p className="text-[#d7ff5f] font-black">
                  USER MENU
                </p>

                <h2 className="text-4xl font-black mt-2">
                  Halo, {user?.name}
                </h2>
              </div>

              <span className="bg-white/10 border border-white/10 rounded-full px-5 py-3 font-black h-fit">
                {user?.role}
              </span>
            </div>

            <div className="grid md:grid-cols-4 gap-5">
              <Link
                to="/create-laporan"
                className="bg-[#d7ff5f] text-black p-6 rounded-3xl font-black hover:-translate-y-1 transition"
              >
                + Buat Laporan
              </Link>

              <Link
                to="/history-laporan"
                className="bg-white/10 border border-white/10 p-6 rounded-3xl font-black hover:bg-white/20 transition"
              >
                History
              </Link>

              <Link
                to="/laporan-public"
                className="bg-white/10 border border-white/10 p-6 rounded-3xl font-black hover:bg-white/20 transition"
              >
                Public
              </Link>

              <Link
                to="/notification"
                className="bg-white/10 border border-white/10 p-6 rounded-3xl font-black hover:bg-white/20 transition"
              >
                Notifikasi
              </Link>
            </div>
          </div>
        </section>
      )}

      {token && (isAdmin || isSuperAdmin) && (
        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="bg-[#111] text-white rounded-[2.5rem] p-8 md:p-10 shadow-2xl">
            <div className="flex flex-col md:flex-row justify-between gap-6 mb-8">
              <div>
                <p className="text-[#d7ff5f] font-black">
                  CONTROL CENTER
                </p>

                <h2 className="text-4xl font-black mt-2">
                  Dashboard Access
                </h2>
              </div>

              <span className="bg-white/10 border border-white/10 rounded-full px-5 py-3 font-black h-fit">
                {user?.role}
              </span>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              <Link
                to="/admin"
                className="bg-[#d7ff5f] text-black p-6 rounded-3xl font-black hover:-translate-y-1 transition"
              >
                Kelola Laporan
              </Link>

              <Link
                to="/laporan-public"
                className="bg-white/10 border border-white/10 p-6 rounded-3xl font-black hover:bg-white/20 transition"
              >
                Laporan Publik
              </Link>

              {isSuperAdmin && (
                <Link
                  to="/super-admin"
                  className="bg-white/10 border border-white/10 p-6 rounded-3xl font-black hover:bg-white/20 transition"
                >
                  Kelola User
                </Link>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default Home;