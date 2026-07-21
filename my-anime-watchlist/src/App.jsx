import React from 'react';
import {Link, Route, Routes} from "react-router";
import Home from "./pages/Home.jsx";
import Watchlist from "./pages/Watchlist.jsx";
import "./index.css"

const App = () => {
    return (
        <main>
            <header className={"nav-bar"}>
                <nav>
                    <Link to="/" className={"link"}>Home</Link>
                    <Link to="/watchlist" className={"link"}>Watchlist</Link>
                </nav>
            </header>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/watchlist" element={<Watchlist />} />
            </Routes>
        </main>
    );
};

export default App;
