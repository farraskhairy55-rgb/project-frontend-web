import {
  useEffect,
  useState,
} from "react";

import {
  Link,
} from "react-router-dom";

import api from "../services/api";

function Notification() {
  const [laporan, setLaporan] =
    useState([]);

  const getNotifications = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const response = await api.get(
        "/laporan/my/history",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLaporan(response.data);
    } catch (error) {
      console.log(error);
      alert("Gagal mengambil notifikasi");
    }
  };

  useEffect(() => {
    getNotifications();
  }, []);

  const notifications = laporan.filter(
    (item) =>
      item.status === "process" ||
      item.status === "selesai"
  );

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white rounded-3xl p-10 shadow-2xl mb-8">
          <h1 className="text-5xl font-extrabold">
            Notifikasi
          </h1>

          <p className="mt-4 text-blue-100">
            Update terbaru status laporan kamu
          </p>
        </div>

        <div className="space-y-5">
          {notifications.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-6"
            >
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-black dark:text-white">
                    {item.title}
                  </h2>

                  <p className="text-gray-500 dark:text-gray-300 mt-2">
                    {item.status === "process"
                      ? "Laporan kamu sudah disetujui admin dan sedang diproses."
                      : "Laporan kamu sudah selesai ditangani."}
                  </p>

                  <p className="text-sm text-gray-400 mt-3">
                    {item.created_at
                      ? new Date(
                          item.created_at
                        ).toLocaleDateString(
                          "id-ID",
                          {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          }
                        )
                      : "-"}
                  </p>
                </div>

                <span
                  className={`px-4 py-2 rounded-full text-sm font-bold ${
                    item.status === "process"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <Link
                to={`/laporan/${item.id}`}
                className="inline-block mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-bold transition"
              >
                Lihat Detail
              </Link>
            </div>
          ))}
        </div>

        {notifications.length === 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-16 text-center">
            <h2 className="text-3xl font-bold text-gray-400">
              Belum ada notifikasi
            </h2>

            <p className="text-gray-500 mt-3">
              Notifikasi akan muncul saat laporan kamu diproses atau selesai.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Notification;