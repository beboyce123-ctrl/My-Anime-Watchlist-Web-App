import { useState, useEffect } from "react";
import { getTopAnime } from "../api/anilist.js";
import AnimeCard from "./AnimeCard.jsx";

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
            <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Prev</button>
            <button disabled={!hasNext} onClick={() => setPage((p) => p + 1)}>Next</button>
        </div>
    );
}

export default Browse;