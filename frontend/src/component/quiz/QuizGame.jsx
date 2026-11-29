
import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import "./QuizGame.css";

const API_URL = import.meta.env.VITE_API_URL;

export default function QuizGame({ questions, onFinish }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const question = questions[currentIndex];

  const isReverse = question?.stage === 3;

  // 문제 공개
  const revealAnswer = useCallback(() => {
    if (revealed || submitting || !question) return;

    setRevealed(true);
  }, [revealed, submitting, question]);

  // Enter 키 이벤트
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key !== "Enter") return;

      e.preventDefault();

      if (!revealed) {
        revealAnswer();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [revealed, revealAnswer]);

  // 정답 또는 오답 처리
  const handleAnswer = async (correct) => {
    if (submitting || !revealed || !question) return;

    try {
      setSubmitting(true);
      setError("");

      await axios.put(
        `${API_URL}/api/update/QuizResult/`,
        null,
        {
          params: {
            id: question.id,
            iscorrect: correct
          },
        }
      );

      // 다음 문제로 이동
      if (currentIndex + 1 >= questions.length) {
        onFinish();
        return;
      }

      setCurrentIndex((prev) => prev + 1);
      setRevealed(false);

    } catch (err) {
      console.error(err);
      setError("답안을 저장하지 못했습니다. 다시 시도해 주세요.");
    } finally {
      setSubmitting(false);
    }
  };
  //넘어가기
  const handleSkip = () => {
    if (submitting || !revealed || !question) return;

    if (currentIndex + 1 >= questions.length) {
      onFinish();
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    setRevealed(false);
    setError("");
  };
  if (!question) return null;

  // 문제와 정답 방향 결정
  const prompt = isReverse
    ? question.meaning
    : question.word;

  const answer = isReverse
    ? question.word
    : question.meaning;

  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="quiz-game">
      <div className="quiz-game-header">
        <span className="quiz-label">WORD QUIZ</span>

        <span className="quiz-stage">
          STAGE {question.stage}
        </span>
      </div>

      <div className="quiz-progress-info">
        <span>문제 진행</span>
        <strong>
          {currentIndex + 1} / {questions.length}
        </strong>
      </div>

      <div className="quiz-progress-bar">
        <div
          className="quiz-progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="quiz-question">
        <span className="quiz-direction">
          {isReverse
            ? "한국어를 보고 영어 단어를 맞혀보세요."
            : "영어 단어의 뜻을 생각해 보세요."}
        </span>

        <h1>{prompt}</h1>

        <div className={`quiz-answer ${revealed ? "revealed" : ""}`}>
          {revealed ? (
            <span>{answer}</span>
          ) : (
            <span className="hidden-answer">?????</span>
          )}
        </div>

        {!revealed && (
          <p className="quiz-hint">
            Enter 키를 눌러 정답 확인
          </p>
        )}
      </div>

      {error && (
        <div className="quiz-error">
          {error}
        </div>
      )}

      {revealed && (
        <div className="quiz-actions">
          <button
            className="quiz-answer-button correct"
            onClick={() => handleAnswer(true)}
            disabled={submitting}
          >
            <span>O</span>
            정답
          </button>
          <button
            className="quiz-answer-button skip"
            onClick={handleSkip}
            disabled={submitting}
          >
            건너뛰기 →
          </button>
          <button
            className="quiz-answer-button incorrect"
            onClick={() => handleAnswer(false)}
            disabled={submitting}
          >
            <span>X</span>
            오답
          </button>
        </div>
      )}

      {submitting && (
        <p className="quiz-submitting">
          답안을 저장하고 있습니다...
        </p>
      )}
    </div>
  );
}
