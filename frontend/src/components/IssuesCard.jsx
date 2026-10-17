import { useNavigate } from "react-router-dom";

export default function IssuesCard() {
    const navigate = useNavigate();

    return (
        <div className="relative inline-block">
            <div className="bg-purple-400 border-4 border-purple-800 rounded-2xl shadow-md p-2 font-kodchasan mt-2">
                <span className="absolute -top-2 -left-2 text-yellow-400 text-3xl animate-glow">✨</span>
                <h1 className="text-blue-950 font-extrabold text-xl">Issues 🚨</h1>
                <p className="text-purple-800 font-semibold text-lg">Ask them in Community Page and get them cleared out!</p>
                <button
                    onClick={() =>
                        navigate(`/community`)
                    }
                    className="bg-purple-600 hover:bg-purple-500 text-white font-semibold py-2 px-6 rounded-xl shadow-md transition"
                    >
                    Visit Community!
                </button>
                <span className="absolute -bottom-2 -right-2 text-yellow-400 text-3xl animate-glow">✨</span>
            </div>
        </div>
    );
}