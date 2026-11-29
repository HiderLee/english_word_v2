
import { useEffect, useState } from "react";
import axios from "axios";
import "./QuizSetup.css";

const API_URL = import.meta.env.VITE_API_URL;

export default function QuizSetup({ onStart }) {
  const [quizData, setQuizData] = useState(null);

  const [counts, setCounts] = useState({
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 퀴즈 데이터 가져오기
  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await axios.get(
          `${API_URL}/api/get/quiz`
        );

        setQuizData(response.data);
      } catch (err) {
        console.error(err);
        setError("퀴즈 데이터를 가져오지 못했습니다.");
      } finally {
        setLoading(false);
      }
    };

    fetchQuiz();
  }, []);

  // Stage별 출제 개수 변경
  const handleCountChange = (stage, value) => {
    setCounts((prev) => ({
      ...prev,
      [stage]: Number(value),
    }));
  };

  // 총 출제 문제 개수
  const totalQuestions = Object.values(counts).reduce(
    (sum, count) => sum + count,
    0
  );

  // 랜덤 문제 생성
  const handleStart = () => {
    if (!quizData || totalQuestions === 0) return;

    const selectedQuestions = [];

    for (let stage = 1; stage <= 5; stage++) {
      const stageWords = [...quizData[`stage_${stage}`]];

      // 랜덤 섞기
      for (let i = stageWords.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [stageWords[i], stageWords[j]] = [
          stageWords[j],
          stageWords[i],
        ];
      }

      // 선택한 개수만큼 추출
      const selected = stageWords.slice(0, counts[stage]);

      selectedQuestions.push(
        ...selected.map((word) => ({
          ...word,
          stage,
        }))
      );
    }

    // 전체 Stage 문제도 섞기
    for (let i = selectedQuestions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [selectedQuestions[i], selectedQuestions[j]] = [
        selectedQuestions[j],
        selectedQuestions[i],
      ];
    }

    onStart(selectedQuestions);
  };

  if (loading) {
    return <div className="quiz-message">데이터를 불러오는 중...</div>;
  }

  if (error) {
    return <div className="quiz-message error">{error}</div>;
  }

  if (!quizData) return null;

  return (
    <div className="quiz-setup">
      <div className="quiz-setup-header">
        <span className="quiz-label">WORD QUIZ</span>
        <h1>오늘의 단어 학습</h1>
        <p>학습하고 싶은 단어의 개수를 선택하세요.</p>
      </div>

      <div className="stage-list">
        {[1, 2, 3, 4, 5].map((stage) => {
          const available = quizData[`stage_${stage}`]?.length ?? 0;
          const total = quizData[`total_stage_${stage}`] ?? 0;

          return (
            <div className="stage-item" key={stage}>
              <div className="stage-info">
                <div>
                  <h3>Stage {stage}</h3>
                  <p>
                    DB 전체 {total}개 · 출제 가능 {available}개
                  </p>
                </div>

                <span className="stage-count">
                  {counts[stage]}개
                </span>
              </div>

              <input
                type="range"
                min="0"
                max={available}
                value={counts[stage]}
                onChange={(e) =>
                  handleCountChange(stage, e.target.value)
                }
                className="stage-slider"
              />

              <div className="slider-labels">
                <span>0개</span>
                <span>{available}개</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="quiz-start-area">
        <div className="total-count">
          <span>총 출제 문제</span>
          <strong>{totalQuestions}개</strong>
        </div>

        <button
          className="quiz-start-button"
          onClick={handleStart}
          disabled={totalQuestions === 0}
        >
          문제 풀기 시작하기
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
