import {useEffect, useState} from "react";
import { searchAnime } from "../api/anilist";
import AnimeCard from "./AnimeCard.jsx";
import Spinner from "./Spinner.jsx";

function Search({ watchlistApi, onSelect }) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query.trim()){
            return;
        }

        setLoading(true);
        const data = await searchAnime(query);
        setResults(data.media);
        setLoading(false);
    };

    return (
        <div>
            <form onSubmit={handleSearch} className="search-container">
                <img src={"search.svg"} alt="search" />
                <input className={"search-input"}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search anime..."
                />
                {loading && <Spinner />}
            </form>
            <div className="search-grid">
                {results.map((anime) => (
                    <AnimeCard
                        key={anime.id}
                        anime={anime}
                        onSelect={onSelect}
                        isInWatchlist={watchlistApi.isInWatchlist(anime.id)}
                        onAdd={watchlistApi.addToWatchlist}
                        onRemove={watchlistApi.removeFromWatchlist}
                    />
                ))}
            </div>
        </div>
    );
}

export default Search;