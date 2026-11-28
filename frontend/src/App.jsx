import { Routes, Route } from "react-router-dom";

import WordManagePage from "./pages/ManageWords";
import Home from "./pages/Homepage";

function App() {
    return (
        <>
            <Routes>
                {/*
                
                <Route path="/quiz" element={<Study />} />
                */}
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