

import { useEffect, useState } from "react";

import WordManage from "../component/WordManage";
import WordInput from "../component/wordInput";
import Navbar from "../component/Navbar";

function WordManagePage() {
    const [words, setWords] = useState([]);

    // 단어 목록 가져오기
    useEffect(() => {
        const getWords = async () => {
            try {
                const response = await fetch("/api/get/words");

                if (!response.ok) {
                    throw new Error("단어 목록을 가져오지 못했습니다.");
                }

                const data = await response.json();

                setWords(data);

            } catch (error) {
                console.error(error);
            }
        };

        getWords();
    }, []);

    return (
        <div>
            <Navbar></Navbar>
            <div className="word-manage-page">
                <WordInput setWords={setWords} />

                <WordManage
                    words={words}
                    setWords={setWords}
                />
            </div>
        </div>
    );
}

export default WordManagePage;
