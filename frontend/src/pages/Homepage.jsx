
import { Link } from "react-router-dom";
import "./Homepage.css";

export default function Home() {
  return (
    <div className="home">
      <header className="home-header">
        <Link to="/" className="home-logo">
          <span className="logo-icon">W</span>
          Wordly
        </Link>

        <span className="header-label">MY ENGLISH SPACE</span>
      </header>

      <main className="home-main">
        <section className="hero">
          <div className="hero-badge">
            ✨ YOUR DAILY ENGLISH ROUTINE
          </div>

          <h1>
            Learn English,
            <br />
            <span>One Word at a Time.</span>
          </h1>

          <p className="hero-description">
            작은 단어 하나부터 시작해 보세요.
            <br />
            꾸준한 학습이 당신의 영어 실력을 만듭니다.
          </p>
        </section>

        <section className="menu-cards">
          <Link to="/words" className="menu-card manage-card">
            <div className="card-top">
              <div className="card-icon manage-icon">📚</div>
              <span className="card-arrow">↗</span>
            </div>

            <div className="card-content">
              <span className="card-category">WORD MANAGEMENT</span>
              <h2>단어 관리</h2>
              <p>
                나만의 영어 단어장을 만들어 보세요.
                단어 등록, 검색, 뜻 수정까지
                편리하게 관리할 수 있어요.
              </p>
            </div>

            <div className="card-bottom">
              <span>단어장 열기</span>
              <span>→</span>
            </div>
          </Link>

          <Link to="/quiz" className="menu-card quiz-card">
            <div className="card-top">
              <div className="card-icon quiz-icon">✏️</div>
              <span className="card-arrow">↗</span>
            </div>

            <div className="card-content">
              <span className="card-category">DAILY PRACTICE</span>
              <h2>문제 풀기</h2>
              <p>
                저장한 단어들을 문제로 풀어보세요.
                반복해서 복습하고 기억에 오래
                남도록 학습해 보세요.
              </p>
            </div>

            <div className="card-bottom">
              <span>학습 시작하기</span>
              <span>→</span>
            </div>
          </Link>
        </section>

        <section className="home-tip">
          <span className="tip-icon">💡</span>
          <p>
            <strong>Small steps, big progress.</strong>
            {" "}매일 조금씩 공부하는 습관이 중요해요.
          </p>
        </section>
      </main>

      <footer className="home-footer">
        <span>WORDLY</span>
        <span>Make every word count.</span>
      </footer>
    </div>
  );
}
