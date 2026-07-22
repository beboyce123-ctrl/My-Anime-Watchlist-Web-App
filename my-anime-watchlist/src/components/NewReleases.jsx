import {useState, useEffect} from "react";
import {getReleasingAnime} from "../api/anilist.js";
import AnimeCard from "./AnimeCard.jsx";
import "./component.css";


function NewReleases({ watchlistApi, onSelect }) {
    const [media, setMedia] = useState([]);
    const [page, setPage] = useState(1);
    const [hasNext, setHasNext] = useState(false);



    useEffect(() => {
        getReleasingAnime(page).then((data) => {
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
            <button className={"page-buttons"} disabled={page === 1} onClick={() => setPage((p) => p - 1)}><img src={"left-arrow.svg"} alt={"Prev"} title={page-1}/></button>
            <button className={"page-buttons"} disabled={!hasNext} onClick={() => setPage((p) => p + 1)}><img src={"right-arrow.svg"} alt={"Next"} title={page}/></button>
        </div>
    );
}

export default NewReleases;