import { useEffect, useState } from "react";
import api from "../services/api";

function CreateLaporan() {
  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");
  const [categoryId, setCategoryId] =
    useState("");
  const [location, setLocation] =
    useState("");
  const [latitude, setLatitude] =
    useState("");
  const [longitude, setLongitude] =
    useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] =
    useState(null);
  const [categories, setCategories] =
    useState([]);

  const getCategories = async () => {
    try {
      const response = await api.get(
        "/categories"
      );

      setCategories(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      return alert(
        "Browser tidak mendukung geolocation"
      );
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(
          position.coords.latitude
        );

        setLongitude(
          position.coords.longitude
        );

        alert("Lokasi berhasil diambil");
      },
      () => {
        alert("Gagal mengambil lokasi");
      }
    );
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    setImage(file);

    if (file) {
      setPreview(
        URL.createObjectURL(file)
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token =
        localStorage.getItem("token");

      const formData = new FormData();

      formData.append("title", title);
      formData.append(
        "description",
        description
      );
      formData.append(
        "category_id",
        categoryId
      );
      formData.append(
        "location",
        location
      );
      formData.append(
        "latitude",
        latitude
      );
      formData.append(
        "longitude",
        longitude
      );

      if (image) {
        formData.append("image", image);
      }

      await api.post("/laporan", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type":
            "multipart/form-data",
        },
      });

      alert(
        "Laporan berhasil dibuat dan menunggu approval admin"
      );

      window.location.href =
        "/history-laporan";
    } catch (error) {
      console.log(error);
      console.log(error.response?.data);

      alert("Gagal membuat laporan");
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  return (
    <div className="min-h-screen bg-[#f6f3ee] p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <p className="text-sm font-black text-black/40 uppercase tracking-widest">
            Create Report
          </p>

          <h1 className="text-5xl font-black text-[#111111] mt-2">
            Buat Laporan
          </h1>

          <p className="text-gray-500 mt-3 max-w-2xl">
            Isi laporan dengan lengkap. Laporan akan masuk
            ke history dan menunggu persetujuan admin.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 bg-white rounded-[2rem] shadow-xl border border-black/5 p-8">
            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <div>
                <label className="block mb-2 font-black text-[#111111]">
                  Judul Laporan
                </label>

                <input
                  type="text"
                  placeholder="Contoh: Jalan rusak"
                  value={title}
                  onChange={(e) =>
                    setTitle(e.target.value)
                  }
                  className="w-full bg-[#f6f3ee] border border-black/10 p-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#d7ff5f]/50 font-semibold"
                  required
                />
              </div>

              <div>
                <label className="block mb-2 font-black text-[#111111]">
                  Deskripsi
                </label>

                <textarea
                  placeholder="Jelaskan laporan secara detail"
                  value={description}
                  onChange={(e) =>
                    setDescription(
                      e.target.value
                    )
                  }
                  className="w-full bg-[#f6f3ee] border border-black/10 p-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#d7ff5f]/50 font-semibold"
                  rows="5"
                  required
                />
              </div>

              <div>
                <label className="block mb-2 font-black text-[#111111]">
                  Lokasi
                </label>

                <input
                  type="text"
                  placeholder="Contoh: Jl. Merdeka No. 10"
                  value={location}
                  onChange={(e) =>
                    setLocation(
                      e.target.value
                    )
                  }
                  className="w-full bg-[#f6f3ee] border border-black/10 p-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#d7ff5f]/50 font-semibold"
                  required
                />
              </div>

              <button
                type="button"
                onClick={getCurrentLocation}
                className="w-full bg-[#111111] hover:bg-black text-[#d7ff5f] p-4 rounded-2xl font-black transition shadow-lg"
              >
                Ambil Lokasi Sekarang
              </button>

              {latitude && longitude && (
                <div className="bg-[#d7ff5f]/40 border border-[#d7ff5f] rounded-2xl p-4 text-[#111111] font-bold">
                  Lokasi GPS berhasil diambil
                  <br />
                  Lat: {latitude}
                  <br />
                  Long: {longitude}
                </div>
              )}

              <div>
                <label className="block mb-2 font-black text-[#111111]">
                  Category
                </label>

                <select
                  value={categoryId}
                  onChange={(e) =>
                    setCategoryId(
                      e.target.value
                    )
                  }
                  className="w-full bg-[#f6f3ee] border border-black/10 p-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#d7ff5f]/50 font-semibold"
                  required
                >
                  <option value="">
                    Pilih Category
                  </option>

                  {categories.map((item) => (
                    <option
                      key={item.id}
                      value={item.id}
                    >
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-2 font-black text-[#111111]">
                  Foto Pendukung
                </label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImage}
                  className="w-full bg-[#f6f3ee] border border-black/10 p-4 rounded-2xl font-semibold"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#d7ff5f] hover:bg-[#c9f24e] text-black p-4 rounded-2xl font-black transition shadow-lg"
              >
                Kirim Laporan
              </button>
            </form>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-[#111111] text-white rounded-[2rem] shadow-xl p-6 sticky top-28">
              <p className="text-sm font-black text-white/40 uppercase tracking-widest mb-4">
                Preview
              </p>

              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-56 object-cover rounded-[1.5rem] mb-5"
                />
              ) : (
                <div className="w-full h-56 bg-white/10 rounded-[1.5rem] flex items-center justify-center text-white/40 mb-5">
                  Belum ada foto
                </div>
              )}

              <div className="flex justify-between gap-3 mb-5">
                <span className="bg-[#d7ff5f] text-black px-4 py-2 rounded-full text-sm font-black">
                  Pending
                </span>

                <span className="bg-white/10 border border-white/10 text-white px-4 py-2 rounded-full text-sm font-bold">
                  {categories.find(
                    (item) =>
                      item.id.toString() ===
                      categoryId
                  )?.name || "Category"}
                </span>
              </div>

              <h2 className="text-3xl font-black">
                {title || "Judul laporan"}
              </h2>

              <p className="text-white/50 mt-3 leading-relaxed">
                {description ||
                  "Deskripsi laporan akan tampil di sini."}
              </p>

              <div className="mt-6 bg-white/10 border border-white/10 rounded-3xl p-5">
                <p className="text-white/40 text-sm font-bold">
                  Lokasi
                </p>

                <p className="font-black mt-2">
                  {location || "-"}
                </p>
              </div>

              {latitude && longitude && (
                <div className="mt-5">
                  <iframe
                    title="Preview Lokasi"
                    src={`https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`}
                    className="w-full h-52 rounded-[1.5rem]"
                    loading="lazy"
                  />
                </div>
              )}

              <p className="text-white/35 text-sm mt-5">
                Laporan tidak akan tampil public sebelum
                disetujui admin.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateLaporan;