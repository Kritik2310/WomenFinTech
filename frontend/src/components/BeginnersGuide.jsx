import { motion } from 'framer-motion';

export default function BeginnersGuide() {
  return (
    <div className="bg-gradient-to-br from-purple-200 to-purple-300 border border-purple-600 rounded-xl shadow-xl p-8 w-full max-w-[110%]  h-[500px] mx-auto col-span-1">
        <h2 className="text-lg font-bold">Beginner's Guide</h2>
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-white p-4 rounded-lg shadow-md gap-3"
            >
                <ul className="mt-2 list-disc list-inside text-sm text-gray-700">
                    <li>Step 1: Add your expenses</li>
                    <li>Step 2: Use tracker to analyze</li>
                    <li>Step 3: Read tips below</li>
                </ul>
        </motion.div>
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-white p-4 rounded-lg shadow-md gap-3"
            >
                <ul className="mt-2 list-disc list-inside text-sm text-gray-700">
                    <li>Step 1: Add your expenses</li>
                    <li>Step 2: Use tracker to analyze</li>
                    <li>Step 3: Read tips below</li>
                </ul>
        </motion.div>
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-white p-4 rounded-lg shadow-md gap-3"
            >
                <ul className="mt-2 list-disc list-inside text-sm text-gray-700">
                    <li>Step 1: Add your expenses</li>
                    <li>Step 2: Use tracker to analyze</li>
                    <li>Step 3: Read tips below</li>
                </ul>
        </motion.div>
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-white p-4 rounded-lg shadow-md gap-3"
            >
                <ul className="mt-2 list-disc list-inside text-sm text-gray-700">
                    <li>Step 1: Add your expenses</li>
                    <li>Step 2: Use tracker to analyze</li>
                    <li>Step 3: Read tips below</li>
                </ul>
        </motion.div>
    </div>
  );
}
