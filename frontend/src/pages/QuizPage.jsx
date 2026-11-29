
import { useState } from "react";
import QuizSetup from "../component/quiz/QuizSetup";
import QuizGame from "../component/quiz/QuizGame";
import QuizComplete from "../component/quiz/QuizComplete";
import Navbar from "../component/Navbar"


export default function QuizPage() {
  const [mode, setMode] = useState("setup");
  const [questions, setQuestions] = useState([]);

  // 퀴즈 시작
  const startQuiz = (selectedQuestions) => {
    setQuestions(selectedQuestions);
    setMode("playing");
  };

  // 퀴즈 종료
  const finishQuiz = () => {
    setMode("complete");
  };

  // 처음 화면으로
  const goHome = () => {
    setQuestions([]);
    setMode("setup");
  };

  return (
    <div>
      <Navbar></Navbar>
      <div className="quiz-page">
        {mode === "setup" && (
          <QuizSetup onStart={startQuiz} />
        )}

        {mode === "playing" && (
          <QuizGame
            questions={questions}
            onFinish={finishQuiz}
          />
        )}

        {mode === "complete" && (
          <QuizComplete onRestart={goHome} />
        )}
      </div>
    </div>
  );
}
