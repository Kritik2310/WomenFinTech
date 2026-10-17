import SummaryCard from "@/components/SummaryCard";
import Video  from "../components/Video";
import IssuesCard from "@/components/IssuesCard";
import { useParams, useLocation } from "react-router-dom";
import QuizCard from "@/components/QuizCard";
import NextVideoCard from "@/components/NextVideoCard";
import { beginnerVideos } from "@/data/videoData";


export default function VideoLesson() {
    const { youtubeId } = useParams();
    const location = useLocation();
    const title = location.state?.title || "Untitled Video";

    //current video index
    const currI = beginnerVideos.findIndex(v => v.youtubeId === youtubeId);
    const nextVideo = beginnerVideos[currI + 1]; //undefined if last video

    return (
        <div className="p-4 text-center">
            <h1 className="text-3xl font-bold text-purple-800 mb-4 font-kodchasan">Video Lesson Module</h1>
            <p className="text-lg text-purple-600 font-kodchasan">Here starts your personalized Finance Learning. 🚀</p>
            <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 font-kodchasan">
            
            {/* Video and summary */}
            <div className="lg:col-span-2 space-y-6">
                <Video youtubeId={youtubeId} />
                <div className="bg-purple-300 border-2 border-purple-600 rounded-2xl w-[500px] ml-40">
                    <h1 className="text-2xl font-bold text-blue-950 mb-4 text-left ml-8 mt-2">{title}</h1>
                </div>
                <SummaryCard />
            </div>

            {/* Side section */}
            <div className="space-y-6">
                <IssuesCard />
                <QuizCard />
                {nextVideo && <NextVideoCard nextVideo={nextVideo}/>}
            </div>
        </div>
        </div>
    );
}