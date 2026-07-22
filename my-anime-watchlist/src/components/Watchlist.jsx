import "./component.css";
import {useMemo, useState} from "react";
import Spinner from "./Spinner.jsx";

const STATUS_LABELS = {
    RELEASING: "Airing",
    FINISHED: "Finished",
    NOT_YET_RELEASED: "Upcoming",
    CANCELLED: "Cancelled",
    HIATUS: "On Hiatus",
};


function Watchlist({ watchlistApi }) {
    const { watchlist, updateWatchStatus, removeFromWatchlist } = watchlistApi;
    const watchStatuses = ["Planning", "Watching", "Completed", "Dropped"];

    const [query, setQuery] = useState("");
    const [watchStatusFilter, setWatchStatusFilter] = useState("all");
    const [airingStatusFilter, setAiringStatusFilter] = useState("all");
    const [sortBy, setSortBy] = useState("dateAdded");

    const filtered = useMemo(() => {
        let result = [...watchlist];

        if (query.trim()) {
            const q = query.toLowerCase();
            result = result.filter((a) => {
                const romaji = a.title.romaji?.toLowerCase() || "";
                const english = a.title.english?.toLowerCase() || "";
                return romaji.includes(q) || english.includes(q);
            });
        }

        if (watchStatusFilter !== "all") {
            result = result.filter((a) => a.watchStatus === watchStatusFilter);
        }

        if (airingStatusFilter !== "all") {
            result = result.filter((a) => a.status === airingStatusFilter);
        }

        if (sortBy === "title") {
            result.sort((a, b) =>
                (a.title.english || a.title.romaji).localeCompare(b.title.english || b.title.romaji)
            );
        } else if (sortBy === "score") {
            result.sort((a, b) => (b.averageScore ?? 0) - (a.averageScore ?? 0));
        }

        return result;
    }, [watchlist, query, watchStatusFilter, airingStatusFilter, sortBy]);



    return (
        <div>
            <form className="watchlist-search-container">
                <img src={"search.svg"} alt="search" />
                <input
                    className={"search-input"}
                    placeholder="Search your watchlist..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            </form>
        <div className="watchlist-controls">
            <select value={watchStatusFilter} onChange={(e) => setWatchStatusFilter(e.target.value)}>
                <option value="all">All watch statuses</option>
                {watchStatuses.map((s) => (
                    <option key={s} value={s}>{s}</option>
                ))}
            </select>

            <select value={airingStatusFilter} onChange={(e) => setAiringStatusFilter(e.target.value)}>
                <option value="all">All airing statuses</option>
                {Object.entries(STATUS_LABELS).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                ))}
            </select>

            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="dateAdded">Date added</option>
                <option value="title">Title (A–Z)</option>
                <option value="score">Score (high to low)</option>
            </select>
        </div>
        <div className="grid">
            {filtered.length === 0 && <img className={"nothing-found-img"} src={"nothing-found.jpg"} alt="nothing-found" />}
            {filtered.map((anime) => (
                <div key={anime.id} className="anime-card">
                    <img className={"cover-image"} src={anime.coverImage.large} alt={anime.title.romaji} />

                    <h1 className={"title"}>{anime.title.english || anime.title.romaji} • ⭐ {anime.averageScore ?? "N/A"}</h1>

                    <div className="anime-card-content">

                        <span className={`status-badge status-${anime.status.toLowerCase()}`}>
                        {STATUS_LABELS[anime.status] || anime.status}</span>

                    <select
                        value={anime.watchStatus}
                        onChange={(e) => updateWatchStatus(anime.id, e.target.value)}
                    >
                        {watchStatuses.map((s) => (
                            <option key={s} value={s}>{s}</option>
                        ))}
                    </select>
                    <button className={"watchlist-buttons"} onClick={() => removeFromWatchlist(anime.id)}>
                        <img src={"watchlist-minus.svg"} alt={"- Watchlist"} title="Remove from watchlist"/>
                    </button>
                    </div>
                </div>
            ))}
        </div>
    </div>
    );
}

export default Watchlist;