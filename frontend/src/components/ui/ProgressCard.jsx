export default function ProgressCard() {

    const title = "Personal Finance Basics";
    const category = "Finance";
    const totalVideos = 4;
    const completedVideos = 2;
    const totalTests = 2;
    const attemptedTests = 1;
    const students = [
        "https://randomuser.me/api/portraits/women/1.jpg",
        "https://randomuser.me/api/portraits/men/2.jpg",
        "https://randomuser.me/api/portraits/women/3.jpg"
    ];

    const totalLessons = totalVideos + totalTests;
    const completedLessons = completedVideos + attemptedTests;
    const progressPercent = Math.round(((completedVideos ?? 0) + (attemptedTests ?? 0)) / ((totalVideos ?? 1) + (totalTests ?? 1)) * 100);

    return(
        <div className="bg-purple-400 border-4 border-purple-800 rounded-2xl shadow-md p-4 font-kodchasan mt-2 ml-2">
            <div className="bg-purple-500 text-purple-900 px-3 py-1 rounded-full w-fit text-xs mb-2 shadow">
                {category}
            </div>

            <h2 className="text-xl font-semibold text-purple-900 mb-2">{title}</h2>

            <div className="text-sm text-purple-900 mb-2">
                <p>📺 Videos Completed: {completedVideos}/{totalVideos}</p>
                <p>📝 Tests Attempted: {attemptedTests}/{totalTests}</p>
            </div>

            <div className="bg-purple-500 h-3 rounded-full mb-2 overflow-hidden">
                <div 
                    className="bg-purple-700 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%`}}
                ></div>
            </div>
            <p className="text-xs text-black mb-3">Progress: {progressPercent}%</p>

            <div className="flex items-center space-x-1 mb-4">
                {students.map((img, i) => (
                    <img
                        key={i}
                        src={img}
                        className="w-6 h-6 rounded-full border-3 border-purple-600"
                        alt="user"
                    />
                ))}
                <span className="ml-2 text-sm font-semibold text-purple-700">+{students.length}</span>
            </div>
        </div>
    )
}