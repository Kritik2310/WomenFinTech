import { useEffect, useRef } from "react";
import bgImage from "../assets/note.png";

const updates = [
  "Equity mutual funds had record inflows in FY25",
  "Fund managers increased equity exposure",
  "SEBI proposes major rule changes for mutual funds",
  "Nearly all equity schemes had negative returns early in FY25",
  "Investors are moving away from ELSS under the new tax regime",
];

const RecentUpdates = () => {
  const orbitRef = useRef([]);
  const centerRef = useRef(null);

  useEffect(() => {
    let angle = 0;
    const interval = setInterval(() => {
      const center = centerRef.current?.getBoundingClientRect();
      const parent = centerRef.current?.parentElement?.getBoundingClientRect();
      if (!center || !parent) return;

      const cx = center.left + center.width / 2 - parent.left;
      const cy = center.top + center.height / 2 - parent.top;

      orbitRef.current.forEach((el, i) => {
        const offset = (i / updates.length) * 2 * Math.PI; // spacing
        const radius = 200; // fixed distance
        const x = cx + radius * Math.cos(angle + offset);
        const y = cy + radius * Math.sin(angle + offset);

        if (el) {
          el.style.left = `${x}px`;
          el.style.top = `${y}px`;
        }
      });

      angle += 0.005; // adjust for rotation speed
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="relative w-full max-w-[90%] md:max-w-[800px] h-[28rem] mx-auto rounded-xl overflow-hidden shadow-xl border border-green-800 col-span-2 right-10"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-green-100 bg-opacity-70 backdrop-blur-sm z-10" />

      {/* Central Circle */}
      <div
        ref={centerRef}
        className="absolute top-1/2 left-1/2 z-20 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-green-300 text-center flex items-center justify-center text-base font-semibold text-green-900 shadow-md border border-green-700"
      >
        Recent Updates
      </div>

      {/* Rotating Update Items */}
      {updates.map((text, index) => (
        <div
          key={index}
          ref={(el) => (orbitRef.current[index] = el)}
          className="absolute z-30 text-green-900 bg-white bg-opacity-90 px-4 py-2 rounded-xl shadow-md w-[220px] text-center transition-all duration-300 hover:scale-105 cursor-pointer"
          style={{
            top: "0px",
            left: "0px",
            transform: "translate(-50%, -50%)",
          }}
          onClick={() => alert(text)}
          title={text}
        >
          {text}
        </div>
      ))}
    </div>
  );
};

export default RecentUpdates;
