import { useEffect, useRef } from "react";
import CircleType  from "circletype/dist/circletype.min.js";
import tigress from "../assets/tigress.png";

export default function CWelcome() {
    const headingRef = useRef();

    useEffect(() => {
        const circleType = new CircleType(headingRef.current);
        circleType.radius(180);
    }, []);

    return (
        <div className="text-center mt-6">
            <h1 ref={headingRef} className="text-5xl font-bold text-purple-900">Welcome To</h1>
            <div className="relative inline-block">
                <span className="absolute -top-2 -left-2 text-yellow-400 text-3xl animate-glow">✨</span>
                <img src={tigress} alt="tigress" className="mx-auto h-[200px] rounded-2xl" />
                <span className="absolute -bottom-2 -right-2 text-yellow-400 text-3xl animate-glow">✨</span>
            </div>
            <h2 className="text-4xl font-extrabold text-blue-900 mt-2"> Dollar Den </h2>
            <p className="text-purple-800 mt-2 italic text-2xl">🪷 A safe space to discuss problems 🪷</p>
        </div>
    );
}