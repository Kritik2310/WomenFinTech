import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function StartLearning(){
    const navigate = useNavigate();

    const handleStart = () => {
        navigate("/learning-module"); //path defined in app.jsx to take to learning page using route fn.
    }
    return (
    <div className="bg-gradient-to-br from-purple-200 to-purple-300 border border-purple-600 rounded-xl shadow-xl p-8 w-full max-w-[110%]  h-[500px] mx-auto col-span-1">
        <h2 className="text-lg font-bold items-center">Start Learning and Enhance</h2>
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-purple-300 p-4 rounded-lg shadow-md gap-3"
            >
                <p className="text-purple-700 mb-6">
                    Take a quick and fun finance quiz tailored for women! Discover your strengths, learn at your pace, and build confidence managing money.
                </p>
                <button
                onClick={handleStart} className="bg-purple-600 hover:bg-purple-400 text-white font-semibold py-2 px-6 rounded-xl shadow transition duration-200">
                    Start Learning
                </button>
        </motion.div>
    </div>
  );
}