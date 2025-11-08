import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const SoalDua = () => {
  const API = "https://api.jikan.moe/v4/top/anime";

  const { data, isLoading, error } = useQuery({
    queryKey: ["top-anime"],
    queryFn: async () => {
      const res = await axios.get(API);
      return res.data.data;
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div className="min-h-screen w-screen bg-[#1a1b26] text-white p-30 pt-15">
      <h1 className="text-3xl font-bold text-center mb-8">TOP ANIME TODAY</h1>

      <div className="flex flex-wrap gap-6">
        {data.map((anime) => (
          <div
            key={anime.mal_id}
            className="relative w-48 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-200"
          >
            {/* Gambar */}
            <img
              src={anime.images.jpg.image_url}
              alt={anime.title}
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-gray-700/50"></div>

            <div className="absolute bottom-2 left-0 w-full bg-linear-0-to-b from-black/80 to-transparent text-white px-3 py-2">
              <p className="font-bold text-lg truncate">{anime.title}</p>
              <p className="text-xs opacity-90">Eps: {anime.episodes ?? "?"}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SoalDua;
