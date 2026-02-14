import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddQuote from "./pages/AddQuote";

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/add" element={<AddQuote />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;