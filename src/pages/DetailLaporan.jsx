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

  // GET DETAIL LAPORAN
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

  // GET COMMENTS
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

  // CREATE COMMENT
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

  // DOWNLOAD PDF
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

    let heightLeft =
      imgHeight;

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
    <div
      id="laporan-detail"
      className="max-w-4xl mx-auto p-6"
    >
      {/* DETAIL LAPORAN */}
      <div className="bg-white shadow rounded-2xl p-6">

        {laporan.image && (
          <img
            src={`http://localhost:5000/uploads/${laporan.image}`}
            alt={laporan.title}
            className="w-full h-72 object-cover rounded-xl mb-6"
          />
        )}

        <h1 className="text-3xl font-bold mb-4">
          {laporan.title}
        </h1>

        <p className="text-gray-700 mb-4">
          {laporan.description}
        </p>

        <div className="space-y-2">
          <p>
            Status:
            <span className="font-bold">
              {" "}
              {laporan.status}
            </span>
          </p>

          <p>
            Category:
            <span className="font-bold">
              {" "}
              {laporan.category_name}
            </span>
          </p>
        </div>

        {/* BUTTON PDF */}
        <button
          onClick={downloadPDF}
          className="bg-red-600 text-white px-5 py-3 rounded-xl mt-6"
        >
          Download PDF
        </button>

      </div>

      {/* KOMENTAR */}
      <div className="mt-10 bg-white shadow rounded-2xl p-6">

        <h2 className="text-2xl font-bold mb-6">
          Komentar
        </h2>

        {/* FORM KOMENTAR */}
        <form onSubmit={handleComment}>

          <textarea
            placeholder="Tulis komentar..."
            value={comment}
            onChange={(e) =>
              setComment(e.target.value)
            }
            className="w-full border rounded-xl p-4"
            rows="4"
            required
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl mt-4"
          >
            Kirim Komentar
          </button>

        </form>

        {/* LIST KOMENTAR */}
        <div className="mt-8 space-y-4">

          {comments.length > 0 ? (
            comments.map((item) => (
              <div
                key={item.id}
                className="border rounded-xl p-4"
              >
                <h3 className="font-bold text-lg">
                  {item.user_name}
                </h3>

                <p className="mt-2 text-gray-700">
                  {item.comment}
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-500">
              Belum ada komentar
            </p>
          )}

        </div>
      </div>
    </div>
  );
}

export default DetailLaporan;