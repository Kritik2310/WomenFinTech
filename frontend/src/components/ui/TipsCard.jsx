export default function TipsCard() {
  return (
    
    <div className="relative bg-gradient-to-br from-purple-200 to-pink-200 border-4 border-purple-700 rounded-xl p-6 shadow-lg max-w-sm font-kodchasan text-left overflow-hidden mt-4 ml-2 items-center">
      <span className="absolute -top-3 -left-3 text-yellow-400 text-4xl animate-glow">✨</span>
      <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 gap-px">
        {Array.from({ length: 36 }).map((_, i) => (
          <div key={i} className="border border-pink-300 opacity-40"></div>
        ))}
      </div>

      <div className="absolute top-2 left-1/2 -translate-x-1/2 flex gap-4 z-10">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="w-4 h-4 bg-white rounded-full border-2 border-pink-300 shadow text-center"
          ></div>
        ))}
      </div>

      <div className="relative z-10">
        <h3 className="text-lg font-bold text-purple-900 mb-2 text-center">✨ Quick Tip ✨</h3>
        <ul className="mt-2 list-disc list-inside text-sm text-purple-800 space-y-1">
          <li>Stay consistent! Even 10 minutes a day builds lasting habits.</li>
          <li>Take small steps, reflect weekly, and reward your progress 🎯</li>
        </ul>
      </div>
      <span className="absolute -bottom-3 -right-3 text-yellow-400 text-4xl animate-glow">✨</span>
    </div>
  );
}