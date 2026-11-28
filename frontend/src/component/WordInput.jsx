
import { useState } from "react";
import "./WordInput.css"


export default function WordInput({ setWords }) {
  const [word, setWord] = useState("");
  const [meaning, setMeaning] = useState("");

  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [duplicate, setDuplicate] = useState(null);

  // 한국어 번역 추출
  function extractKoreanTranslations(data) {
    const result = [];

    function extractSense(sense) {
      // 현재 의미의 번역
      for (const translation of sense.translations || []) {
        if (translation.language?.code === "ko") {
          result.push(translation.word);
        }
      }

      // 하위 의미의 번역도 추출
      for (const subsense of sense.subsenses || []) {
        extractSense(subsense);
      }
    }

    for (const entry of data.entries || []) {
      for (const sense of entry.senses || []) {
        extractSense(sense);
      }
    }

    return [...new Set(result.filter(Boolean))];
  }

  // 영어 단어로 한국어 뜻 추천받기
  async function searchMeaning() {
    const inputWord = word.trim();

    if (!inputWord) {
      setError("영어 단어를 먼저 입력해주세요.");
      return;
    }

    setLoading(true);
    setError("");
    setRecommendations([]);

    try {
      const response = await fetch(
        `https://freedictionaryapi.com/api/v1/entries/en/${encodeURIComponent(inputWord)}?translations=true`
      );

      if (!response.ok) {
        throw new Error("사전 API 요청에 실패했습니다.");
      }

      const data = await response.json();
      const translations = extractKoreanTranslations(data);

      setRecommendations(translations);

      if (translations.length === 0) {
        setError("한국어 번역을 찾지 못했습니다. 직접 입력해주세요.");
      }
    } catch (err) {
      setError(err.message || "뜻을 불러오지 못했습니다.");
    } finally {
      setLoading(false);
    }
  }

  // 추천 뜻 선택
  function selectMeaning(value) {
    setMeaning((prev) => {
      if (!prev.trim()) return value;

      const current = prev.split(",").map((v) => v.trim());

      if (current.includes(value)) return prev;

      return `${prev}, ${value}`;
    });
  }

  // 단어 등록
  async function submitWord() {
    const cleanWord = word.trim();
    const cleanMeaning = meaning.trim();

    setError("");
    setDuplicate(null);

    if (!cleanWord || !cleanMeaning) {
      setError("영어 단어와 한국어 뜻을 모두 입력해주세요.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/post/word", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          word: cleanWord,
          meaning: cleanMeaning,
        }),
      });

      const data = await response.json();

      // 중복 단어
      if (response.status === 401) {
        setError("이미 등록된 단어입니다.");
        setDuplicate(data);
        return;
      }

      if (!response.ok) {
        throw new Error(
          data.detail || data.message || "단어 등록에 실패했습니다."
        );
      }

      // 서버에서 반환한 객체를 words 배열에 추가
      setWords((prev) => [...prev, data]);

      // 입력값 초기화
      setWord("");
      setMeaning("");
      setRecommendations([]);
      setError("");
      setDuplicate(null);

    } catch (err) {
      setError(err.message || "서버와 통신할 수 없습니다.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="word-input">
      <div className="word-input-group">
        <label>영어 단어</label>

        <div className="word-search">
          <input
            type="text"
            value={word}
            placeholder="영어 단어 입력"
            onChange={(e) => {
              setWord(e.target.value);
              setRecommendations([]);
              setError("");
              setDuplicate(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") searchMeaning();
            }}
          />

          <button
            type="button"
            onClick={searchMeaning}
            disabled={loading}
          >
            {loading ? "검색 중..." : "뜻 추천"}
          </button>
        </div>
      </div>

      {/* 추천 뜻 */}
      {recommendations.length > 0 && (
        <div className="word-recommendations">
          <p>추천 뜻 (선택하면 입력됩니다)</p>

          <div className="recommendation-list">
            {recommendations.map((value, index) => (
              <button
                type="button"
                key={`${value}-${index}`}
                onClick={() => selectMeaning(value)}
              >
                {value}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="word-input-group">
        <label>한국어 뜻</label>

        <textarea
          value={meaning}
          placeholder="한국어 뜻을 입력하거나 추천 뜻을 선택하세요."
          onChange={(e) => setMeaning(e.target.value)}
          rows={3}
        />
      </div>

      {/* 에러 메시지 */}
      {error && (
        <div className="word-error" role="alert">
          {error}
        </div>
      )}

      {/* 중복 단어의 서버 응답 */}
      {duplicate && (
        <div className="word-duplicate">
          <p>서버에서 반환한 기존 단어 정보</p>
          <pre>{JSON.stringify(duplicate, null, 2)}</pre>
        </div>
      )}

      <button
        type="button"
        className="word-submit"
        onClick={submitWord}
        disabled={submitting}
      >
        {submitting ? "등록 중..." : "단어 등록"}
      </button>
    </div>
  );
}
