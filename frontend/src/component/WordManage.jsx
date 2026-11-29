
import { useMemo, useState } from "react";
import "./WordManage.css";

const API_URL = "/api";

const SORT_OPTIONS = [
    { value: "stage", label: "Stage" },
    { value: "created_day", label: "생성일" },
    { value: "last_reviewed", label: "최근 복습일" },
    { value: "accuracy", label: "정답률" },
];

export default function WordManage({ words, setWords }) {
    const [search, setSearch] = useState("");
    const [editing, setEditing] = useState({});

    // 정렬 상태
    const [sortBy, setSortBy] = useState("stage");
    const [ascending, setAscending] = useState(true);
    const [showSortMenu, setShowSortMenu] = useState(false);

    // 정답률 계산
    const getAccuracy = (word) => {
        const total = word.correct_num + word.incorrect_num;

        if (total === 0) return null;

        return word.correct_num * 100 / total;
    };

    // 검색 + 정렬
    const filteredWords = useMemo(() => {
        const result = words.filter((item) =>
            item.word.toLowerCase().includes(search.toLowerCase())
        );

        result.sort((a, b) => {
            const aValue = sortBy === "accuracy"
                ? getAccuracy(a)
                : a[sortBy];

            const bValue = sortBy === "accuracy"
                ? getAccuracy(b)
                : b[sortBy];

            // 정답률 측정불가는 항상 맨 마지막
            if (sortBy === "accuracy") {
                if (aValue === null) return 1;
                if (bValue === null) return -1;
            }

            let comparison;

            if (typeof aValue === "number" && typeof bValue === "number") {
                comparison = aValue - bValue;
            } else {
                comparison = String(aValue ?? "").localeCompare(
                    String(bValue ?? "")
                );
            }

            return ascending ? comparison : -comparison;
        });

        return result;
    }, [words, search, sortBy, ascending]);

    // 수정 API
    const updateWord = async (id, field, value) => {
        try {
            let url = "";

            if (field === "meaning") {
                url = `${API_URL}/update/meaning/?id=${id}&meaning=${encodeURIComponent(value)}`;
            } else if (field === "correct_num") {
                url = `${API_URL}/update/correct_num/?id=${id}&num=${value}`;
            } else if (field === "incorrect_num") {
                url = `${API_URL}/update/incorrect_num/?id=${id}&num=${value}`;
            } else if (field === "stage") {
                url = `${API_URL}/update/stage/?id=${id}&num=${value}`;
            }

            const response = await fetch(url, {
                method: "PATCH",
            });

            if (!response.ok) {
                throw new Error("단어 수정 실패");
            }

            const updatedWord = await response.json();

            setWords((prev) =>
                prev.map((word) =>
                    word.id === id ? updatedWord : word
                )
            );

        } catch (error) {
            console.error(error);
            alert("단어 수정에 실패했습니다.");
        }
    };

    // 삭제 API
    const deleteWord = async (id) => {
        if (!window.confirm("정말 삭제하시겠습니까?")) return;

        try {
            const response = await fetch(
                `${API_URL}/delete/word?id=${id}`,
                {
                    method: "DELETE",
                }
            );

            if (!response.ok) {
                throw new Error("단어 삭제 실패");
            }

            setWords((prev) =>
                prev.filter((word) => word.id !== id)
            );

        } catch (error) {
            console.error(error);
            alert("단어 삭제에 실패했습니다.");
        }
    };

    // 수정 가능한 입력값 관리
    const handleEdit = (id, field, value) => {
        setEditing((prev) => ({
            ...prev,
            [`${id}-${field}`]: value,
        }));
    };

    // 수정 완료
    const handleSave = async (word, field) => {
        const key = `${word.id}-${field}`;
        const value = editing[key];

        if (value === undefined) return;

        await updateWord(word.id, field, value);

        setEditing((prev) => {
            const next = { ...prev };
            delete next[key];
            return next;
        });
    };

    return (
        <div className="word-manage-panel">

            <div className="word-manage-header">
                <h2>단어 관리</h2>
                <span>{filteredWords.length}개</span>
            </div>

            {/* 검색 */}
            <input
                className="word-search"
                type="text"
                placeholder="영어 단어 검색..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {/* 정렬 */}
            <div className="word-sort">
                <button
                    className="word-sort-main"
                    onClick={() => setAscending((prev) => !prev)}
                >
                    {ascending ? "↑ 오름차순" : "↓ 내림차순"}
                </button>
                <div className="sort-status">
                    <span className="sort-status-label">현재 정렬</span>
                    <span className="sort-status-value">
                        {SORT_OPTIONS.find(option => option.value === sortBy)?.label}
                    </span>
                </div>
                <button
                    className="word-sort-arrow"
                    onClick={() => setShowSortMenu((prev) => !prev)}
                    aria-label="정렬 기준 선택"
                >
                    ▾
                </button>

                {showSortMenu && (
                    <div className="word-sort-menu">
                        {SORT_OPTIONS.map((option) => (
                            <button
                                key={option.value}
                                className={
                                    sortBy === option.value
                                        ? "active"
                                        : ""
                                }
                                onClick={() => {
                                    setSortBy(option.value);
                                    setShowSortMenu(false);
                                }}
                            >
                                {option.label}
                                {sortBy === option.value && " ✓"}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* 단어 목록 */}
            <div className="word-list">

                {filteredWords.length === 0 ? (
                    <div className="word-empty">
                        검색 결과가 없습니다.
                    </div>
                ) : (
                    filteredWords.map((word) => (
                        <div className="word-item" key={word.id}>

                            <div className="word-item-header">
                                <h3>{word.word}</h3>

                                <div className="word-meta">
                                    <span>생성일: {word.created_day}</span>
                                    <span>최근 복습: {word.last_reviewed}</span>
                                    <span>
                                        정답률: {
                                            getAccuracy(word) === null
                                                ? "측정불가"
                                                : `${getAccuracy(word)}%`
                                        }
                                    </span>
                                </div>

                                <button
                                    className="word-delete"
                                    onClick={() => deleteWord(word.id)}
                                >
                                    삭제
                                </button>
                            </div>

                            {/* 뜻 */}
                            <div className="word-field">
                                <label>뜻</label>

                                <div className="word-edit-row">
                                    <input
                                        value={
                                            editing[`${word.id}-meaning`]
                                            ?? word.meaning
                                        }
                                        onChange={(e) =>
                                            handleEdit(word.id, "meaning", e.target.value)
                                        }
                                    />

                                    <button
                                        onClick={() => handleSave(word, "meaning")}
                                        disabled={editing[`${word.id}-meaning`] === undefined}
                                    >
                                        저장
                                    </button>
                                </div>
                            </div>

                            {/* 정답 횟수 */}
                            <div className="word-field">
                                <label>정답 횟수</label>

                                <div className="word-edit-row">
                                    <input
                                        type="number"
                                        min="0"
                                        value={
                                            editing[`${word.id}-correct_num`]
                                            ?? word.correct_num
                                        }
                                        onChange={(e) =>
                                            handleEdit(word.id, "correct_num", e.target.value)
                                        }
                                    />

                                    <button
                                        onClick={() => handleSave(word, "correct_num")}
                                        disabled={editing[`${word.id}-correct_num`] === undefined}
                                    >
                                        저장
                                    </button>
                                </div>
                            </div>

                            {/* Stage 변경 */}
                            <div className="word-field">
                                <label>stage변경</label>

                                <div className="word-edit-row">
                                    <input
                                        type="number"
                                        min="0"
                                        max="5"
                                        value={
                                            editing[`${word.id}-stage`]
                                            ?? word.stage
                                        }
                                        onChange={(e) =>
                                            handleEdit(word.id, "stage", e.target.value)
                                        }
                                    />

                                    <button
                                        onClick={() => handleSave(word, "stage")}
                                        disabled={editing[`${word.id}-stage`] === undefined}
                                    >
                                        저장
                                    </button>
                                </div>
                            </div>

                            {/* 오답 횟수 */}
                            <div className="word-field">
                                <label>오답 횟수</label>

                                <div className="word-edit-row">
                                    <input
                                        type="number"
                                        min="0"
                                        value={
                                            editing[`${word.id}-incorrect_num`]
                                            ?? word.incorrect_num
                                        }
                                        onChange={(e) =>
                                            handleEdit(word.id, "incorrect_num", e.target.value)
                                        }
                                    />

                                    <button
                                        onClick={() => handleSave(word, "incorrect_num")}
                                        disabled={editing[`${word.id}-incorrect_num`] === undefined}
                                    >
                                        저장
                                    </button>
                                </div>
                            </div>

                        </div>
                    ))
                )}

            </div>
        </div>
    );
}
