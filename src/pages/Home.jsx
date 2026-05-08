import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Home() {
  const [laporan, setLaporan] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState("");

  // PAGINATION
  const [currentPage, setCurrentPage] =
    useState(1);

  const itemsPerPage = 6;

  // GET LAPORAN
  const getLaporan = async () => {
    try {
      setLoading(true);

      const response = await api.get(
        "/laporan"
      );

      setLaporan(response.data);
    } catch (error) {
      console.log(error);

      setError(
        "Gagal mengambil data laporan"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getLaporan();
  }, []);

  // FILTER
  const filteredLaporan =
    laporan.filter((item) => {

      const cocokJudul =
        item.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const cocokStatus =
        status === ""
          ? true
          : item.status === status;

      return (
        cocokJudul &&
        cocokStatus
      );
    });

  // PAGINATION LOGIC
  const totalPages = Math.ceil(
    filteredLaporan.length /
    itemsPerPage
  );

  const startIndex =
    (currentPage - 1) *
    itemsPerPage;

  const currentData =
    filteredLaporan.slice(
      startIndex,
      startIndex + itemsPerPage
    );

  // LOADING UI
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100 dark:bg-gray-900">

        <h1 className="text-3xl font-bold text-black dark:text-white">
          Loading...
        </h1>

      </div>
    );
  }

  // ERROR UI
  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100 dark:bg-gray-900">

        <h1 className="text-2xl font-bold text-red-600">
          {error}
        </h1>

      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">

      {/* TITLE */}
      <h1 className="text-4xl font-bold mb-8 text-black dark:text-white">
        Dashboard Laporan
      </h1>

      {/* SEARCH + FILTER */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">

        <input
          type="text"
          placeholder="Cari laporan..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="border p-3 rounded-xl w-full bg-white dark:bg-gray-800 dark:text-white"
        />

        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setCurrentPage(1);
          }}
          className="border p-3 rounded-xl bg-white dark:bg-gray-800 dark:text-white"
        >
          <option value="">
            Semua Status
          </option>

          <option value="pending">
            Pending
          </option>

          <option value="process">
            Process
          </option>

          <option value="selesai">
            Selesai
          </option>

        </select>

      </div>

      {/* EMPTY STATE */}
      {filteredLaporan.length === 0 && (
        <div className="text-center py-20">

          <h2 className="text-2xl font-bold text-gray-500 dark:text-gray-300">
            Belum ada laporan
          </h2>

        </div>
      )}

      {/* LIST LAPORAN */}
      <div className="grid md:grid-cols-3 gap-6">

        {currentData.map((item) => (
          <div
            key={item.id}
            className="bg-white dark:bg-gray-800 shadow rounded-2xl overflow-hidden"
          >

            {item.image && (
              <img
                src={`http://localhost:5000/uploads/${item.image}`}
                alt={item.title}
                className="w-full h-52 object-cover"
              />
            )}

            <div className="p-5">

              <h2 className="text-2xl font-bold text-black dark:text-white">
                {item.title}
              </h2>

              <p className="mt-3 text-gray-700 dark:text-gray-300">
                {item.description}
              </p>

              <p className="mt-3 text-black dark:text-white">
                Status:
                <span className="font-bold">
                  {" "}
                  {item.status}
                </span>
              </p>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                User:
                {" "}
                {item.user_name}
              </p>

              <Link
                to={`/laporan/${item.id}`}
                className="inline-block mt-5 bg-blue-600 text-white px-5 py-2 rounded-xl"
              >
                Detail
              </Link>

            </div>
          </div>
        ))}

      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-10 flex-wrap">

          <button
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage(
                currentPage - 1
              )
            }
            className="bg-gray-300 dark:bg-gray-700 dark:text-white px-4 py-2 rounded disabled:opacity-50"
          >
            Prev
          </button>

          {[...Array(totalPages)].map(
            (_, index) => (
              <button
                key={index}
                onClick={() =>
                  setCurrentPage(
                    index + 1
                  )
                }
                className={`px-4 py-2 rounded ${
                  currentPage ===
                  index + 1
                    ? "bg-blue-600 text-white"
                    : "bg-gray-300 dark:bg-gray-700 dark:text-white"
                }`}
              >
                {index + 1}
              </button>
            )
          )}

          <button
            disabled={
              currentPage === totalPages
            }
            onClick={() =>
              setCurrentPage(
                currentPage + 1
              )
            }
            className="bg-gray-300 dark:bg-gray-700 dark:text-white px-4 py-2 rounded disabled:opacity-50"
          >
            Next
          </button>

        </div>
      )}

    </div>
  );
}

export default Home;