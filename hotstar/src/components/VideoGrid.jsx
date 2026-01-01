import VideoCard from "./VideoCard";

const VideoGrid = () => {
  const videos = [
    {
      id: 1,
      title: "Titanic",
      genre: "Romance /Adventure",
      duration: "3h:14m",
      thumbnail:
        "https://m.media-amazon.com/images/I/61xncIl872L._AC_UF894,1000_QL80_.jpg",
    },
    {
      id: 2,
      title: "God Father",
      genre: "Crime/Drama",
      duration: "2h:55m",
      thumbnail:
        "https://m.media-amazon.com/images/M/MV5BNGEwYjgwOGQtYjg5ZS00Njc1LTk2ZGEtM2QwZWQ2NjdhZTE5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    },
    {
      id: 3,
      title: "HARRY POTTER",
      genre: "Kids/Fantasy",
      duration: " 8 Movies",
      thumbnail:
        "https://m.media-amazon.com/images/M/MV5BNTU1MzgyMDMtMzBlZS00YzczLThmYWEtMjU3YmFlOWEyMjE1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    },
    {
      id: 4,
      title: "Manichithrathazhu",
      genre: "Psychological Thriller",
      duration: "2h:30m",
      thumbnail:
        "https://c.saavncdn.com/867/Manichitrathazhu-Malayalam-1993-20250402200537-500x500.jpg",
    },
    {
      id: 5,
      title: "3 idiots",
      genre: "Comedy/Drama",
      duration: "2h:50m",
      thumbnail:
        "https://m.media-amazon.com/images/M/MV5BNzc4ZWQ3NmYtODE0Ny00YTQ4LTlkZWItNTBkMGQ0MmUwMmJlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    },
    {
      id: 6,
      title: "Naruto",
      genre: "Anime/Action",
      duration: "500 Episodes",
      thumbnail:
        "https://upload.wikimedia.org/wikipedia/en/9/94/NarutoCoverTankobon1.jpg",
    },
    {
      id: 7,
      title: "Inside Out",
      genre: "Animation/Family",
      duration: "1h:35m",
      thumbnail:
        "https://lumiere-a.akamaihd.net/v1/images/p_insideout_19751_af12286c.jpeg",
    },
    {
      id: 8,
      title: "Nayakan",
      genre: "Crime/action",
      duration: "2h:45m",
      thumbnail:
        "https://m.media-amazon.com/images/S/pv-target-images/0f80080fa17448c8e3d3beeb8c3aef611143b96fbbc0acf3e4975929d54e6354.jpg",
    },
  ];

  return (
    <div className="video-grid">
      {videos.map((video) => (
        <VideoCard key={video.id} {...video} />
      ))}
    </div>
  );
};

export default VideoGrid;
