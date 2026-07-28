import React from 'react';
import "./index.css"
import {Link, Route, Routes} from "react-router";
import {useWatchlist} from "./hooks/useWatchlist.jsx";
import Browse from "./components/Browse.jsx";
import Search from "./components/Search.jsx";
import Watchlist from "./components/Watchlist.jsx";
import NewReleases from "./components/NewReleases.jsx";

const App = () => {
    const watchlistApi = useWatchlist();

    return (
        <main>
            <header className={"nav-bar"}>
                <nav>
                    <Link className={"link"} to="/" end>Browse</Link>
                    <Link className={"link"} to="/search">Search</Link>
                    <Link className={"link"} to="/releases">New Releases</Link>
                    <Link className={"link"} to="/watchlist">Watchlist ({watchlistApi.watchlist.length})</Link>
                </nav>
            </header>

            <Routes>
                <Route path="/" element={<Browse watchlistApi={watchlistApi} />} />
                <Route path="/search" element={<Search watchlistApi={watchlistApi} />} />
                <Route path="/releases" element={<NewReleases watchlistApi={watchlistApi} />} />
                <Route path="/watchlist" element={<Watchlist watchlistApi={watchlistApi} />} />
            </Routes>
        </main>
    );
};

export default App;
