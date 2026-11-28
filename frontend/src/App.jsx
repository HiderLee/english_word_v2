import { Routes, Route } from "react-router-dom";

import WordManagePage from "./pages/ManageWords";

function App() {
    return (
        <>
            <Routes>
                {/*
                <Route path="/" element={<Home />} />
                <Route path="/quiz" element={<Study />} />
                */}

                <Route
                    path="/words"
                    element={<WordManagePage />}
                />
            </Routes>
        </>
    );
}

export default App;