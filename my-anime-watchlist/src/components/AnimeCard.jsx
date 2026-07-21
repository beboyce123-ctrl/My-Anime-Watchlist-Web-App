const STATUS_LABELS = {
    RELEASING: "Airing",
    FINISHED: "Finished",
    NOT_YET_RELEASED: "Upcoming",
    CANCELLED: "Cancelled",
    HIATUS: "On Hiatus",
};

function AnimeCard({ anime, onSelect, isInWatchlist, onAdd, onRemove }) {
    return (
        <div className="anime-card">
            <img className={"cover-image"}
                src={anime.coverImage.large}
                alt={anime.title.romaji}
                onClick={() => onSelect(anime.id)}
            />
            <h1 className={"title"}>{anime.title.english || anime.title.romaji}</h1>

            <div className="anime-card-content">
                <span className={`status-badge status-${anime.status.toLowerCase()}`}>
                {STATUS_LABELS[anime.status] || anime.status}</span>

                <span>•</span>
                <p>⭐ {anime.averageScore ?? "N/A"}</p>

                <span>•</span>
            {isInWatchlist ? (
                <button className={"watchlist-buttons"} onClick={() => onRemove(anime.id)}>
                    <img src={"Watchlist Minus.svg"} alt={"- Watchlist"} title="Remove from watchlist"/>
                </button>
            ) : (
                <button className={"watchlist-buttons"} onClick={() => onAdd(anime)}>
                    <img src={"Watchlist Plus.svg"} alt={"+ Watchlist"} title="Add to watchlist"/>
                </button>
            )}
            </div>
        </div>
    );
}

export default AnimeCard;