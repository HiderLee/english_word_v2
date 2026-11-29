import { Routes, Route } from "react-router-dom";

import WordManagePage from "./pages/ManageWords";
import Home from "./pages/Homepage";
import QuizPage from "./pages/QuizPage";

function App() {
    return (
        <>
            <Routes>
        
                <Route path="/quiz" element={<QuizPage />} />
                <Route path="/" element={<Home />} />
                <Route
                    path="/words"
                    element={<WordManagePage />}
                />
            </Routes>
        </>
    );
}

export default App;