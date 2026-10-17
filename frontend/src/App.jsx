import { useState } from "react";
import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import StartLearning from "./components/StartLearning";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import LearningModule from "./pages/LearningModule";
import VideoLesson from "./pages/VideoLesson";
import NextVideoCard from "./components/NextVideoCard";
import CommunityModule from "./pages/CommunityModule";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <Router>
      <div className="relative min-h-screen bg-gray-100">
        <Sidebar isOpen={sidebarOpen} />
        <div
          className={`transition-all duration-300 ${
            sidebarOpen ? "ml-48" : "ml-20"
          }`}
        >
          <Navbar toggleSidebar={toggleSidebar} sidebarOpen={sidebarOpen} />
          <main className="p-4">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/learning-module" element={<LearningModule />} />
              <Route path="/learning-module/:videoId" element={<VideoLesson />} />
              <Route path="/video-lesson/:videoId" element={<NextVideoCard />} />
              <Route path="/community" element={<CommunityModule />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;