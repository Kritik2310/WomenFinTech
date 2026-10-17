import coin from "../../assets/coin.png";

export default function LevelCard({ level="Beginner" }) {
    return(
        <div>
            <div className="bg-purple-400 border-4 border-purple-800 rounded-2xl shadow-md p-2 font-kodchasan mt-2">
                <div className="font-extrabold text-purple-900 text-left text-xl mb-2">Level</div>
                <div className="relative inline-block">
                    <span className="absolute -top-2 -left-2 text-yellow-400 text-lg animate-glow">✨</span>
                    <div className="px-6 py-2 border-3 border-dashed border-purple-700 rounded-full text-purple-800 font-semibold text-lg bg-purple-300">
                        {level}
                    </div>
                    <span className="absolute -bottom-2 -right-2 text-yellow-400 text-lg animate-glow">✨</span>
                </div>
            </div>
        </div>
        
    );
} 