import { useEffect, useState } from "react";
import api from "../services/api";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Admin() {
  const [laporan, setLaporan] =
    useState([]);

  const [statistik, setStatistik] =
    useState({});

  // GET semua laporan
  const getLaporan = async () => {
    try {
      const response = await api.get(
        "/laporan"
      );

      setLaporan(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // GET statistik
  const getStatistik = async () => {
    try {
      const response = await api.get(
        "/laporan/statistik"
      );

      setStatistik(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // UPDATE status
  const updateStatus = async (
    id,
    status
  ) => {
    try {
      const token =
        localStorage.getItem("token");

      await api.put(
        `/laporan/${id}`,
        {
          status,
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      alert("Status berhasil diubah");

      getLaporan();
      getStatistik();
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Gagal update status"
      );
    }
  };

  useEffect(() => {
    getLaporan();
    getStatistik();
  }, []);

  // DATA CHART
  const chartData = [
    {
      name: "Pending",
      value:
        Number(statistik.pending) || 0,
    },
    {
      name: "Process",
      value:
        Number(statistik.process) || 0,
    },
    {
      name: "Selesai",
      value:
        Number(statistik.selesai) || 0,
    },
  ];

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-8">
        Admin Panel
      </h1>

      {/* CARD STATISTIK */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">

        <div className="bg-blue-600 text-white p-6 rounded-2xl shadow">
          <h2 className="text-xl">
            Total
          </h2>

          <p className="text-3xl font-bold">
            {statistik.total || 0}
          </p>
        </div>

        <div className="bg-yellow-500 text-white p-6 rounded-2xl shadow">
          <h2 className="text-xl">
            Pending
          </h2>

          <p className="text-3xl font-bold">
            {statistik.pending || 0}
          </p>
        </div>

        <div className="bg-orange-500 text-white p-6 rounded-2xl shadow">
          <h2 className="text-xl">
            Process
          </h2>

          <p className="text-3xl font-bold">
            {statistik.process || 0}
          </p>
        </div>

        <div className="bg-green-600 text-white p-6 rounded-2xl shadow">
          <h2 className="text-xl">
            Selesai
          </h2>

          <p className="text-3xl font-bold">
            {statistik.selesai || 0}
          </p>
        </div>

      </div>

      {/* BAR CHART */}
      <div className="bg-white shadow rounded-2xl p-6 mb-8">

        <h2 className="text-2xl font-bold mb-6">
          Grafik Statistik
        </h2>

        <div className="w-full h-[400px]">

          <ResponsiveContainer width="100%" height="100%">

            <BarChart data={chartData}>

              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="value"
                fill="#2563eb"
                radius={[10, 10, 0, 0]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>
      </div>

      {/* LIST LAPORAN */}
      <div className="grid gap-4">

        {laporan.map((item) => (
          <div
            key={item.id}
            className="bg-white border rounded-2xl p-4 shadow"
          >

            {item.image && (
              <img
                src={`http://localhost:5000/uploads/${item.image}`}
                alt={item.title}
                className="w-full h-52 object-cover rounded-xl mb-4"
              />
            )}

            <h2 className="text-2xl font-bold">
              {item.title}
            </h2>

            <p className="mt-2 text-gray-700">
              {item.description}
            </p>

            <p className="mt-2">
              Status:
              <span className="font-bold">
                {" "}
                {item.status}
              </span>
            </p>

            <p className="text-sm text-gray-500 mt-1">
              User:
              {" "}
              {item.user_name}
            </p>

            <div className="flex gap-2 mt-4">

              <button
                onClick={() =>
                  updateStatus(
                    item.id,
                    "process"
                  )
                }
                className="bg-yellow-500 text-white px-4 py-2 rounded-xl"
              >
                Process
              </button>

              <button
                onClick={() =>
                  updateStatus(
                    item.id,
                    "selesai"
                  )
                }
                className="bg-green-600 text-white px-4 py-2 rounded-xl"
              >
                Selesai
              </button>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Admin;