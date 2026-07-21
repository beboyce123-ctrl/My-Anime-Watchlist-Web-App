import "./component.css";

const STATUS_LABELS = {
    RELEASING: "Airing",
    FINISHED: "Finished",
    NOT_YET_RELEASED: "Upcoming",
    CANCELLED: "Cancelled",
    HIATUS: "On Hiatus",
};

function Watchlist({ watchlistApi }) {
    const { watchlist, updateStatus, removeFromWatchlist } = watchlistApi;
    const watchStatuses = ["Planning", "Watching", "Completed", "Dropped"];

    return (
        <div className="grid">
            {watchlist.length === 0 && <p>Your watchlist is empty.</p>}
            {watchlist.map((anime) => (
                <div key={anime.id} className="anime-card">
                    <img className={"cover-image"} src={anime.coverImage.large} alt={anime.title.romaji} />
                    <h1 className={"title"}>{anime.title.english || anime.title.romaji}</h1>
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
                        <img src={"Watchlist Minus.svg"} alt={"- Watchlist"} title="Remove from watchlist"/>
                    </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Watchlist;