import { useState } from "react";
import api from "../services/api";

function CreateLaporan() {
  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");
  const [categoryId, setCategoryId] =
    useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token =
        localStorage.getItem("token");

      await api.post(
        "/laporan",
        {
          title,
          description,
          category_id: categoryId,
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      alert("Laporan berhasil dibuat");

      window.location.href = "/";
    } catch (error) {
      console.log(error);

      alert("Gagal membuat laporan");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Tambah Laporan</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Judul laporan"
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <br />
        <br />

        <textarea
          placeholder="Deskripsi"
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <br />
        <br />

        <input
          type="number"
          placeholder="Category ID"
          onChange={(e) =>
            setCategoryId(e.target.value)
          }
        />

        <br />
        <br />

        <button type="submit">
          Kirim Laporan
        </button>
      </form>
    </div>
  );
}

export default CreateLaporan;