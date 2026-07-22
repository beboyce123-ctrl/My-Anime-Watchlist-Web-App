const STATUS_LABELS = {
    RELEASING: "Airing",
    FINISHED: "Finished",
    NOT_YET_RELEASED: "Upcoming",
    CANCELLED: "Cancelled",
    HIATUS: "On Hiatus",
};

function formatAiringDate(unixTimestamp) {
    return new Date(unixTimestamp * 1000).toLocaleDateString(undefined, {
        weekday: "long",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
}

function formatTimeUntil(seconds) {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    if (days > 0) return `${days}d ${hours}h`;
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
}

function AnimeCard({ anime, onSelect, isInWatchlist, onAdd, onRemove }) {
    const next = anime.nextAiringEpisode;

    return (
        <div className="anime-card">
            <img className={"cover-image"}
                src={anime.coverImage.large}
                alt={anime.title.romaji}
                onClick={() => onSelect(anime.id)}
            />
            {next && (
                <div className="next-episode tooltip-wrapper">
                    <span className="tooltip-text">Ep {next.episode} in {formatTimeUntil(next.timeUntilAiring)} • {formatAiringDate(next.airingAt)}</span>
                </div>
            )}
            <h1 className={"title"}>{anime.title.english || anime.title.romaji}</h1>

            <div className="anime-card-content">
                <span className={`status-badge status-${anime.status.toLowerCase()}`}>
                {STATUS_LABELS[anime.status] || anime.status}</span>

                <span>•</span>
                <p>⭐ {anime.averageScore ?? "N/A"}</p>

                <span>•</span>
            {isInWatchlist ? (
                <button className={"watchlist-buttons"} onClick={() => onRemove(anime.id)}>
                    <img src={"watchlist-minus.svg"} alt={"- Watchlist"} title="Remove from watchlist"/>
                </button>
            ) : (
                <button className={"watchlist-buttons"} onClick={() => onAdd(anime)}>
                    <img src={"watchlist-plus.svg"} alt={"+ Watchlist"} title="Add to watchlist"/>
                </button>
            )}
            </div>
        </div>
    );
}

export default AnimeCard;