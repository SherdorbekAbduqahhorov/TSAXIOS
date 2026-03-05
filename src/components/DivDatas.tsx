import React, { useEffect, useState } from "react";
import axios from "axios";

interface Geo {
  lat: string;
  lng: string;
}

interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: Geo;
}

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
}

function UserCards() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    axios
      .get<User[]>("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="text-center mt-10 text-lg">Loading...</div>;
  }

  return (
    <div className="min-h-screen py-12 mt-[80px]">
      <div className="newcontainer">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {users.map((user) => (
            <div
              key={user.id}
              className="p-6 rounded-2xl shadow-md hover:shadow-xl 
                         hover:-translate-y-2 transition-all duration-300 cursor-pointer border"
              style={{
                backgroundColor: "var(--back-grey)",
                borderColor: "var(--border-color)",
              }}
            >
              <div
                className="h-1 w-12 mb-4 rounded"
                style={{ backgroundColor: "var(--card-accent)" }}
              />

              <h2 className="font-semibold text-lg mb-1">{user.name}</h2>
              <p
                className="text-sm mb-1 font-medium"
                style={{ color: "var(--email-color)" }}
              >
                {user.email}
              </p>
              <p className="text-sm mb-2 opacity-80">@{user.username}</p>

              <div className="text-sm opacity-70">
                <p>
                  {user.address.street}, {user.address.suite}
                </p>
                <p>
                  {user.address.city} - {user.address.zipcode}
                </p>
              </div>

              <div className="mt-4 text-xs opacity-60">
                Geo: {user.address.geo.lat}, {user.address.geo.lng}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default UserCards;