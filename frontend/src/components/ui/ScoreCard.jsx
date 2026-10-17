import testicon from "../../assets/test-icon.png";

export default function ScoreCard({ score = 7 }) {
  const percentage = (score / 10) * 100;

  return (
    <div className="bg-purple-400 border-4 border-purple-800 rounded-2xl shadow-lg p-4 w-full max-w-sm font-kodchasan mt-2">
      
      <h3 className="text-xl font-bold text-black text-left mr-2">You Scored:</h3>

      
      <div className="flex items-center justify-center mt-2 gap-4">
        
        <div className="flex flex-col items-center">
          <img src={testicon} alt="Score Icon" className="w-20 h-20 mb-2" />
        </div>

        
        <div className="flex flex-col items-center">
          <div className="text-4xl font-extrabold text-blue-950">{score}/10</div>

          
          <div className="relative w-24 h-24 mt-2">
            <svg className="w-full h-full transform -rotate-90" viewBox="1 1 36 36">
              <circle
                cx="19"
                cy="19"
                r="16"
                stroke="#4b006e"
                strokeWidth="4"
                fill="none"
              />
              <circle
                cx="19"
                cy="19"
                r="16"
                stroke="#a855f7"
                strokeWidth="4"
                fill="none"
                strokeDasharray={`${percentage}, 100`}
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}