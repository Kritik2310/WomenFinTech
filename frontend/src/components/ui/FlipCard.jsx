import { useState } from "react";

export default function FlipCard({ frontTitle, backTitle, backContent, bgColor }) {
    const [flipped,setFlipped] = useState(false);

    return (
        <div className="w-72 h-52 perspective"
        onMouseEnter={() => setFlipped(true)}
        onMouseLeave={() => setFlipped(false)}
        >
            <div className={`relative w-full h-full duration-700 transform-style-preserve-3d ${flipped ? "rotate-y-180" : ""}`}>
                <div className="absolute w-full h-full backface-hidden bg-purple-200 border-4 border-purple-900 rounded-2xl flex items-center justify-center text-4xl font-bold text-blue-950">
                    {frontTitle}
                </div>

                <div className={`absolute w-full h-full rotate-y-180 backface-hidden ${bgColor} border-4 border-blue-950 rounded-2xl p-3 text-center text-sm flex flex-col justify-center`}>
                    <h2 className="text-xl font-bold mb-2">{backTitle}</h2>
                    <p className="text-xl">{backContent}</p>
                </div>
            </div>
        </div>
    );
}