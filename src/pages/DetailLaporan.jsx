import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";

function DetailLaporan() {
  const { id } = useParams();

  const [laporan, setLaporan] =
    useState({});

  const [comments, setComments] =
    useState([]);

  const [comment, setComment] =
    useState("");

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const isAdmin =
    user?.role === "admin" ||
    user?.role === "super_admin";

  const getDetail = async () => {
    try {
      const response = await api.get(
        `/laporan/${id}`
      );

      setLaporan(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const getComments = async () => {
    try {
      const response = await api.get(
        `/comments/${id}`
      );

      setComments(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (status) => {
    try {
      const token =
        localStorage.getItem("token");

      await api.put(
        `/laporan/${id}`,
        { status },
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      alert("Status berhasil diubah");

      getDetail();
    } catch (error) {
      console.log(error);
      alert("Gagal update status");
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();

    try {
      const token =
        localStorage.getItem("token");

      await api.post(
        "/comments",
        {
          laporan_id: id,
          comment,
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      alert("Komentar berhasil");

      setComment("");

      getComments();
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Gagal komentar"
      );
    }
  };

  const downloadPDF = async () => {
    const element =
      document.getElementById(
        "laporan-detail"
      );

    const canvas =
      await html2canvas(element);

    const data =
      canvas.toDataURL("image/png");

    const pdf = new jsPDF(
      "p",
      "mm",
      "a4"
    );

    const imgWidth = 190;
    const pageHeight = 295;

    const imgHeight =
      (canvas.height * imgWidth) /
      canvas.width;

    let heightLeft = imgHeight;
    let position = 10;

    pdf.addImage(
      data,
      "PNG",
      10,
      position,
      imgWidth,
      imgHeight
    );

    heightLeft -= pageHeight;

    while (heightLeft >= 0) {
      position =
        heightLeft - imgHeight;

      pdf.addPage();

      pdf.addImage(
        data,
        "PNG",
        10,
        position,
        imgWidth,
        imgHeight
      );

      heightLeft -= pageHeight;
    }

    pdf.save(
      `laporan-${laporan.id}.pdf`
    );
  };

  useEffect(() => {
    getDetail();
    getComments();
  }, []);

  return (
    <div className="min-h-screen bg-[#f6f3ee] p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <p className="text-sm font-black text-black/40 uppercase tracking-widest">
            Report Detail
          </p>

          <h1 className="text-5xl font-black text-[#111111] mt-2">
            Detail Laporan
          </h1>

          <p className="text-gray-500 mt-3">
            Lihat informasi lengkap laporan, lokasi, status,
            dan komentar.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <div
              id="laporan-detail"
              className="bg-white rounded-[2rem] shadow-xl border border-black/5 overflow-hidden"
            >
              <div className="relative">
                {laporan.image ? (
                  <img
                    src={`http://localhost:5000/uploads/${laporan.image}`}
                    alt={laporan.title}
                    className="w-full h-[430px] object-cover"
                  />
                ) : (
                  <div className="w-full h-[430px] bg-[#111111] flex items-center justify-center text-white/40">
                    Tidak ada gambar
                  </div>
                )}

                <div className="absolute top-6 left-6 flex gap-3 flex-wrap">
                  <span className="bg-[#d7ff5f] text-black px-5 py-2 rounded-full font-black shadow-lg">
                    {laporan.status || "pending"}
                  </span>

                  <span className="bg-black/70 backdrop-blur-xl text-white px-5 py-2 rounded-full font-bold">
                    {laporan.category_name || "Category"}
                  </span>
                </div>
              </div>

              <div className="p-8 md:p-10">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                  <div>
                    <h2 className="text-4xl md:text-5xl font-black text-[#111111] leading-tight">
                      {laporan.title ||
                        "Judul laporan"}
                    </h2>

                    <p className="text-gray-500 mt-4 leading-relaxed max-w-3xl">
                      {laporan.description ||
                        "Tidak ada deskripsi"}
                    </p>
                  </div>

                  <button
                    onClick={downloadPDF}
                    className="bg-[#111111] text-[#d7ff5f] px-6 py-4 rounded-2xl font-black hover:bg-black transition shadow-lg whitespace-nowrap"
                  >
                    Download PDF
                  </button>
                </div>

                <div className="grid md:grid-cols-4 gap-4 mt-10">
                  <div className="bg-[#f6f3ee] rounded-3xl p-5">
                    <p className="text-black/40 font-black text-sm uppercase">
                      Status
                    </p>

                    <h3 className="font-black text-xl mt-3 text-[#111111]">
                      {laporan.status || "-"}
                    </h3>
                  </div>

                  <div className="bg-[#f6f3ee] rounded-3xl p-5">
                    <p className="text-black/40 font-black text-sm uppercase">
                      Category
                    </p>

                    <h3 className="font-black text-xl mt-3 text-[#111111]">
                      {laporan.category_name || "-"}
                    </h3>
                  </div>

                  <div className="bg-[#f6f3ee] rounded-3xl p-5">
                    <p className="text-black/40 font-black text-sm uppercase">
                      Lokasi
                    </p>

                    <h3 className="font-black text-lg mt-3 text-[#111111] line-clamp-2">
                      {laporan.location || "-"}
                    </h3>
                  </div>

                  <div className="bg-[#f6f3ee] rounded-3xl p-5">
                    <p className="text-black/40 font-black text-sm uppercase">
                      Tanggal
                    </p>

                    <h3 className="font-black text-lg mt-3 text-[#111111]">
                      {laporan.created_at
                        ? new Date(
                            laporan.created_at
                          ).toLocaleDateString(
                            "id-ID",
                            {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            }
                          )
                        : "-"}
                    </h3>
                  </div>
                </div>

                {laporan.latitude &&
                  laporan.longitude && (
                    <div className="mt-10">
                      <div className="flex justify-between items-center flex-wrap gap-4 mb-5">
                        <div>
                          <p className="text-sm font-black text-black/40 uppercase tracking-widest">
                            Location
                          </p>

                          <h2 className="text-3xl font-black text-[#111111]">
                            Lokasi Laporan
                          </h2>
                        </div>

                        <a
                          href={`https://www.google.com/maps?q=${laporan.latitude},${laporan.longitude}`}
                          target="_blank"
                          className="bg-[#d7ff5f] text-black px-6 py-3 rounded-full font-black hover:scale-105 transition"
                        >
                          Buka Maps
                        </a>
                      </div>

                      <iframe
                        title="Lokasi Laporan"
                        src={`https://maps.google.com/maps?q=${laporan.latitude},${laporan.longitude}&z=15&output=embed`}
                        className="w-full h-80 rounded-[2rem] border border-black/10"
                        loading="lazy"
                      />
                    </div>
                  )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              {isAdmin && (
                <div className="bg-[#111111] text-white rounded-[2rem] p-6 shadow-xl">
                  <p className="text-sm font-black text-white/40 uppercase tracking-widest">
                    Admin Panel
                  </p>

                  <h2 className="text-3xl font-black mt-2">
                    Tindakan
                  </h2>

                  <p className="text-white/45 mt-3 leading-relaxed">
                    Admin dapat memproses laporan setelah
                    melihat detail laporan terlebih dahulu.
                  </p>

                  <div className="mt-6 space-y-3">
                    {laporan.status ===
                      "pending" && (
                      <button
                        onClick={() =>
                          updateStatus("process")
                        }
                        className="w-full bg-[#d7ff5f] text-black px-5 py-4 rounded-2xl font-black hover:scale-[1.02] transition"
                      >
                        Approve Laporan
                      </button>
                    )}

                    {laporan.status !==
                      "selesai" && (
                      <button
                        onClick={() =>
                          updateStatus("selesai")
                        }
                        className="w-full bg-white/10 border border-white/10 text-white px-5 py-4 rounded-2xl font-black hover:bg-white/20 transition"
                      >
                        Tandai Selesai
                      </button>
                    )}
                  </div>
                </div>
              )}

              <div className="bg-white rounded-[2rem] shadow-xl border border-black/5 p-6">
                <p className="text-sm font-black text-black/40 uppercase tracking-widest">
                  Comments
                </p>

                <h2 className="text-3xl font-black text-[#111111] mt-2">
                  Komentar
                </h2>

                <form
                  onSubmit={handleComment}
                  className="mt-5"
                >
                  <textarea
                    placeholder="Tulis komentar..."
                    value={comment}
                    onChange={(e) =>
                      setComment(e.target.value)
                    }
                    className="w-full bg-[#f6f3ee] border border-black/10 rounded-2xl p-4 focus:outline-none focus:ring-4 focus:ring-[#d7ff5f]/50 font-semibold"
                    rows="4"
                    required
                  />

                  <button
                    type="submit"
                    className="w-full bg-[#111111] text-[#d7ff5f] px-6 py-4 rounded-2xl mt-4 font-black hover:bg-black transition"
                  >
                    Kirim Komentar
                  </button>
                </form>

                <div className="mt-6 space-y-4 max-h-[460px] overflow-y-auto pr-2">
                  {comments.length > 0 ? (
                    comments.map((item) => (
                      <div
                        key={item.id}
                        className="bg-[#f6f3ee] rounded-3xl p-5"
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-full bg-[#111111] text-[#d7ff5f] flex items-center justify-center font-black">
                            {item.user_name
                              ?.charAt(0)
                              ?.toUpperCase()}
                          </div>

                          <h3 className="font-black text-[#111111]">
                            {item.user_name}
                          </h3>
                        </div>

                        <p className="text-gray-600 leading-relaxed">
                          {item.comment}
                        </p>
                      </div>
                    ))
                  ) : (
                    <div className="bg-[#f6f3ee] rounded-3xl p-6 text-center">
                      <p className="text-gray-500 font-bold">
                        Belum ada komentar
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-[#d7ff5f] rounded-[2rem] p-6 shadow-xl">
                <p className="text-sm font-black text-black/50 uppercase tracking-widest">
                  Note
                </p>

                <h3 className="text-2xl font-black mt-2">
                  Laporan publik
                </h3>

                <p className="text-black/60 mt-3 leading-relaxed">
                  Laporan hanya tampil di halaman publik
                  setelah status berubah menjadi process
                  atau selesai.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetailLaporan;