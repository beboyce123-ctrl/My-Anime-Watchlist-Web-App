import { useState, useEffect } from "react";
import { getTopAnime } from "../api/anilist.js";
import AnimeCard from "./AnimeCard.jsx";
import "./component.css"

function Browse({ watchlistApi, onSelect }) {
    const [media, setMedia] = useState([]);
    const [page, setPage] = useState(1);
    const [hasNext, setHasNext] = useState(false);

    useEffect(() => {
        getTopAnime(page).then((data) => {
            setMedia(data.media);
            setHasNext(data.pageInfo.hasNextPage);
        });
    }, [page]);

    return (
        <div>

            <h1 className={"welcome"}>Welcome to My Anime Watchlist!</h1>
            <div className="grid">
                {media.map((anime) => (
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
            <button className={"page-buttons"} disabled={page === 1} onClick={() => setPage((p) => p - 1)}><img src={"left-arrow.svg"} alt={"Prev"} title={page-1}/></button>
            <button className={"page-buttons"} disabled={!hasNext} onClick={() => setPage((p) => p + 1)}><img src={"right-arrow.svg"} alt={"Next"} title={page}/></button>
        </div>
    );
}

export default Browse;