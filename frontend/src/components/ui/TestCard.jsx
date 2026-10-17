import { Book } from "lucide-react";

export default function TestCard() {
    const tests = [
        { id:1, title: "Test-1"},
        { id:2, title: "Test-2"},
    ];

    return (
        <div className="bg-purple-400 border-4 border-purple-900 rounded-xl p-4 shadow-md font-kodchasan ml-2 mt-4">
            <h2 className="text-xl font-semibold text-purple-600 mb-4 text-center">🧠 Test Yourself</h2>

            <div className="space-y-4">
                {tests.map((test) => (
                    <div 
                        key={test.id}
                        className="flex items-center justify-between bg-purple-400 rounded-lg px-4 py-3 hover:bg-purple-600 transition cursor-pointer"
                    >
                       <div className="flex items-center gap-3">
                            <Book className="text-purple-800" />
                            <span className="text-lg font-semibold text-purple-900">{test.title}</span>
                        </div>
                        <button className="bg-purple-700 text-black px-3 py-1 rounded-md text-sm hover:bg-purple-700">
                            Start
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}