import React from "react";
import ReactDOM from "react-dom/client";
import {BrowserRouter, Route, Routes} from "react-router";
import App from './App.jsx';
import {WatchlistProvider} from "./hooks/useWatchlist.jsx";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter basename={"/My-Anime-Watchlist-Web-App/"}>
      <WatchlistProvider>
          <App />
      </WatchlistProvider>
  </BrowserRouter>,
)
