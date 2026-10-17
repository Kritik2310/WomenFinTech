import { useNavigate } from "react-router-dom";

const beginnerVideos = [
  {
    youtubeId: "tGksSddO6Tk",
    title: "Finance 101: Introduction to Budgeting",
  },
  {
    youtubeId: "hRZVZDj1W0s",
    title: "Basics of Saving and Investing",
  },
  {
    youtubeId: "Q1yQdO-8vUs",
    title: "Understanding Bank Accounts",
  },
  {
    youtubeId: "ZqFrSgG_j38",
    title: "How to Manage Money Effectively",
  },
];

export default function VideoCard({ videos = beginnerVideos }) {
  const navigate = useNavigate();

  return (
    <div className="w-full border-4 border-purple-900 font-kodchasan space-y-4 mt-4 mb-3 rounded-2xl bg-purple-300 p-4">
      <h2 className="font-extrabold text-lg text-purple-950 text-center">
        Videos To Learn From
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
        {videos.map((video, idx) => (
          <div
            key={idx}
            className="bg-purple-400 p-4 rounded-2xl shadow flex flex-col items-center space-y-3 hover:scale-105 transition"
          >
            <iframe
              className="rounded-lg"
              width="100%"
              height="200"
              src={`https://www.youtube.com/embed/${video.youtubeId}`}
              title={video.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>

            <div className="text-sm text-center font-semibold text-purple-800 px-2">
              {video.title}
            </div>

            <button
              onClick={() =>
                navigate(`/learning-module/${video.youtubeId}`, {
                  state: { title: video.title },
                })
              }
              className="bg-purple-600 hover:bg-purple-500 text-white font-semibold py-2 px-6 rounded-xl shadow-md transition"
            >
              Start Financing!
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
