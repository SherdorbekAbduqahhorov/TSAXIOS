import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

interface Album {
  userId: number;
  id: number;
  title: string;
}

function AboutPage() {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    axios
      .get<Album[]>("https://jsonplaceholder.typicode.com/albums?_limit=12")
      .then((res) => {
        setAlbums(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-color)] text-[var(--text-color)] transition-colors duration-300">
      <Navbar />

      <div className="pt-28 newcontainer">
        {loading ? (
          <div className="text-center text-lg mt-10">Loading...</div>
        ) : (
          <div className="mt-[120px] grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {albums.map((album) => (
              <div
                key={album.id}
                className="p-6 rounded-2xl shadow-md hover:shadow-xl 
                           hover:-translate-y-2 transition-all duration-300 cursor-pointer border"
                style={{ backgroundColor: "var(--back-grey)" }}
              >
                <h2 className="font-semibold text-lg mb-2">{album.title}</h2>
                <p className="text-sm opacity-70">User ID: {album.userId}</p>
                <p className="text-xs mt-3 opacity-50">Album ID: {album.id}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AboutPage;