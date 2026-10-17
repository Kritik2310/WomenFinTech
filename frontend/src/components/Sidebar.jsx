import { Home, PieChart, BotMessageSquare, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Sidebar = ({ isOpen }) => {
  const nav = useNavigate();


  return (
    <div className={`min-h-screen fixed top-0 left-0 h-full bg-indigo-200 transition-all duration-300 ${isOpen ? 'w-48' : 'w-19'} overflow-hidden z-50`}>
      <div className="flex flex-col items-start py-6 space-y-6 px-4">
        <div className="flex items-center gap-5 cursor-pointer">
          <Home onClick = {() => { nav("/")}} className="w-6 h-6" />
          {isOpen && <span className="text-sm font-medium">Home</span>}
        </div>
        <div onClick = {() => { nav("/learning-module")}} className="flex items-center gap-5 cursor-pointer">
          <PieChart className="w-6 h-6" />
          {isOpen && <span className="text-sm font-medium">Learning</span>}
        </div>
        <div onClick = {() => { nav("/community")}} className="flex items-center gap-5 cursor-pointer">
          <BotMessageSquare  className="w-6 h-6" />
          {isOpen && <span className="text-sm font-medium">Community</span>}
        </div>
        <div className="flex items-center gap-5">
          <BookOpen className="w-6 h-6" />
          {isOpen && <span className="text-sm font-medium">Resources</span>}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;