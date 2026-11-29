
import "./QuizComplete.css";

export default function QuizComplete({ onRestart }) {
  return (
    <div className="quiz-complete">
      <div className="complete-icon">🏆</div>

      <span className="quiz-label">QUIZ COMPLETED</span>

      <h1>학습 완료!</h1>

      <p>모든 문제를 풀었습니다.</p>

      <button onClick={onRestart}>
        처음으로 돌아가기
        <span>→</span>
      </button>
    </div>
  );
}
