import { useEffect, useState } from "react";
import api from "../services/api";

function Profile() {

  const [user, setUser] =
    useState({});

  const getProfile = async () => {
    try {

      const token =
        localStorage.getItem("token");

      const response = await api.get(
        "/profile",
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      setUser(response.data.user);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getProfile();
  }, []);

  return (
    <div className="max-w-2xl mx-auto p-6">

      <div className="bg-white shadow rounded-2xl p-8">

        <h1 className="text-3xl font-bold mb-8">
          Profile User
        </h1>

        <div className="space-y-4">

          <div>
            <p className="text-gray-500">
              Nama
            </p>

            <h2 className="text-xl font-bold">
              {user.name}
            </h2>
          </div>

          <div>
            <p className="text-gray-500">
              Email
            </p>

            <h2 className="text-xl font-bold">
              {user.email}
            </h2>
          </div>

          <div>
            <p className="text-gray-500">
              Role
            </p>

            <h2 className="text-xl font-bold">
              {user.role}
            </h2>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Profile;