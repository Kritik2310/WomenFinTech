import ScoreCard from "../components/ui/ScoreCard";
import VideoCard from "../components/ui/VideoCard";
import LevelCard from "../components/ui/LevelCard";
import ProgressCard from "@/components/ui/ProgressCard";
import TestCard from "@/components/ui/TestCard";
import TipsCard from "@/components/ui/TipsCard";
import VideoLesson from "../pages/VideoLesson";

export default function LearningModule() {
  return (
    <div className="p-4 text-center">
      <h1 className="text-3xl font-bold text-purple-800 mb-4 font-kodchasan">Learning Module</h1>
      <p className="text-lg text-purple-600 font-kodchasan">Here starts your personalized finance journey. 🚀</p>
      
      <div className="flex flex-wrap w-full px-4 mt-2">
        <div className="w-full lg:w-1/3">
            <ScoreCard />
        </div>
        <div className="w-full lg:w-1/3">
            <LevelCard />
        </div>
        <div className="w-full lg:w-1/3">
            <ProgressCard />
        </div>
      </div>

      <div className="flex flex-wrap w-full px-4">
        <div className="w-full lg:w-2/3">
            <VideoCard  />
        </div>

        <div className="w-full lg:w-1/3">
            <TestCard />
            <TipsCard />
        </div>
      </div>
    </div>
  );
}