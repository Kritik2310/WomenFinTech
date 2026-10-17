import { useState } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import Lottie from "lottie-react";
import success from "../assets/congrats.json";
import fail from "../assets/fail.json";

ChartJS.register(ArcElement, Tooltip, Legend);

const questions = [
  {
    question: "What is a budget",
    options: ["A loan", "A savings plan", "An investment", "A type of credit"],
    correct: 1,
  },
  {
    question: "What does 'saving' mean in personal finance?",
    options: [
      "Spending all your money",
      "Putting aside money for future use",
      "Paying taxes",
      "Taking a loan",
    ],
    correct: 1,
  },
  {
    question: "Which of these is a good reason to start an emergency fund?",
    options: [
      "To buy luxury items",
      "To go on vacation",
      "To cover unexpected expenses",
      "To invest in stocks",
    ],
    correct: 2,
  },
  {
    question: "What is a mutual fund?",
    options: [
      "A savings account",
      "A loan from a bank",
      "A pool of money for investing",
      "A credit card feature",
    ],
    correct: 2,
  },
  {
    question: "What does ‘credit score’ represent?",
    options: [
      "Your bank balance",
      "Your income level",
      "Your credit card limit",
      "Your ability to repay borrowed money",
    ],
    correct: 3,
  },
];

export default function QuizCard() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currQ = questions[current];

  const handleOptionClick = (idx) => {
    setSelected(idx);
    setShowAnswer(true);
    if (idx === currQ.correct) setScore(score + 1);
  };

  const handleNext = () => {
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setSelected(null);
      setShowAnswer(false);
    } else {
      setShowResult(true);
    }
  };

  const pieData = {
    labels: ["Correct", "Incorrect"],
    datasets: [
      {
        data: [score, questions.length - score],
        backgroundColor: ["#34D399", "#F87171"],
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="bg-purple-400 border-4 border-purple-800 rounded-2xl shadow-md p-4 font-kodchasan mt-4 max-w-lg mx-auto">
      {!showResult ? (
        <>
          <h1 className="text-3xl font-bold text-blue-950 mb-4">Let's Test</h1>
          <p className="text-lg text-blue-900 mb-4">
            Now let's see what you've learned. Answer these 5 questions. 🚀
          </p>

          <p className="text-md font-semibold mb-2">{currQ.question}</p>

          <div className="space-y-2">
            {currQ.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleOptionClick(idx)}
                className={`block w-full text-left px-4 py-2 rounded border ${
                  selected === idx
                    ? showAnswer && idx === currQ.correct
                      ? "bg-green-300 border-green-600"
                      : "bg-red-300 border-red-600"
                    : "bg-purple-300 hover:bg-purple-500 border-blue-600"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {showAnswer && (
            <div className="mt-3 text-sm text-purple-900 font-semibold">
              {selected === currQ.correct ? "Correct ✅" : "Incorrect ❌"}
            </div>
          )}

          <button
            onClick={handleNext}
            className="mt-4 bg-purple-600 text-black px-4 py-2 rounded-2xl hover:bg-blue-500 hover:text-white"
          >
            {current + 1 === questions.length ? "Finish" : "Next ➡"}
          </button>
        </>
      ) : (
        <div className="text-center">
          <h3 className="text-xl font-semibold text-purple-900 mb-3">
            🎉 Your Score: {score}/{questions.length}
          </h3>

          <div className="w-40 mx-auto">
            <Doughnut data={pieData} />
          </div>

          <div className="w-48 mx-auto mt-4">
            <Lottie animationData={score >= 3 ? success : fail} loop />
          </div>
        </div>
      )}
    </div>
  );
}