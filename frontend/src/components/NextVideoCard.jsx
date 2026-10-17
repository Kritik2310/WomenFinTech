import { useNavigate } from "react-router-dom";

export default function NextVideoCard({ nextVideo }) {
    const navigate = useNavigate();

    if (!nextVideo) {
        return (
            <div className="bg-purple-400 border-4 border-purple-800 rounded-2xl shadow-md p-2 font-kodchasan mt-2">
                <p className="text-center text-purple-800">No next video available 🎉</p>
            </div>
        );
    }

    const handleNextClick = () => {
        navigate(`/video-lesson/${nextVideo.youtubeId}`, {
            state: { title: nextVideo.title },
        });
    };

    return (
        <div className="bg-purple-400 border-4 border-purple-800 rounded-2xl shadow-md p-2 font-kodchasan mt-2">
            <h2 className="text-3xl font-bold text-blue-950 mb-4 font-kodchasan">Next Video to be Played</h2>

            <div className="w-full h-32 bg-purple-300 rounded-2xl flex items-center justify-center mb-3 border-3 border-purple-600">
                <span className="text-2xl text-purple-700">▶️</span>
            </div>

            <div className="text-center text-purple-700 font-semibold mb-2">
                <p className="text-md">{nextVideo.title}</p>
            </div>

            <button 
                onClick={handleNextClick}
                className="bg-purple-600 hover:bg-purple-400 hover:text-white text-black font-medium px-4 py-1 rounded-2xl shadow-sm">
                    Next ➡
            </button>
        </div>
    );
}
