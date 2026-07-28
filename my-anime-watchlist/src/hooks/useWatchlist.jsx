import {createContext, useCallback, useContext, useEffect, useState} from "react";

const WatchlistContext = createContext(null);

const STORAGE_KEY = "anime-watchlist";

export function WatchlistProvider({ children }) {

    const [watchlist, setWatchlist] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
    }, [watchlist]);

    const addToWatchlist = useCallback((anime, watchStatus = "Planning") => {
        setWatchlist((prev) => {
            if (prev.some((a) => a.id === anime.id)) return prev;
            return [...prev, { ...anime, watchStatus }];
        });
    }, []);

    const updateWatchStatus = useCallback((id, watchStatus) => {
        setWatchlist((prev) => prev.map((a) => (a.id === id ? { ...a, watchStatus } : a)));
    }, []);

    const removeFromWatchlist = useCallback((id) => {
        setWatchlist((prev) => prev.filter((a) => a.id !== id));
    }, []);

    const isInWatchlist = useCallback(
        (id) => watchlist.some((a) => a.id === id),
        [watchlist]
    );

    return (
        <WatchlistContext.Provider value={{ watchlist, addToWatchlist, updateWatchStatus, removeFromWatchlist, isInWatchlist }}>
            {children}
        </WatchlistContext.Provider>
    );
}

export function useWatchlist() {
    const ctx = useContext(WatchlistContext);
    if (!ctx) throw new Error("useWatchlist must be used within WatchlistProvider");
    return ctx;
}

