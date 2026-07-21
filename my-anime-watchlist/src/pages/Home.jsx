import React, {useState, useEffect} from 'react';
import Spinner from './components/Spinner.jsx';
import Search from './components/Search.jsx';
import AnimeCard from './components/AnimeCard.jsx';
import {useDebounce} from "./hooks/useDebounce.js";
import "../index.css"

const API_BASE_URL = "";

const Home = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const debouncedSearchTerm = useDebounce(searchTerm);

    const [animeList, setAnimeList] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const fetchAnime = async (query = '') => {
        setIsLoading(true);
        setErrorMessage('');

        try {

            const response = await fetch(``);

            if (!response.ok) {
                throw new Error(`${response.status}`);
            }

            const data = await response.json();
            console.log(data);

            if (data.Response === 'False') {
                setErrorMessage(data.Error || "Failed to fetch anime");
                setAnimeList([]);
                return;
            }

            setAnimeList(data.results || []);

        } catch (error) {
            console.log(`Error fetching anime for ${error}`);
            setErrorMessage(`Error fetching anime. Please try again`);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchAnime(debouncedSearchTerm);
    }, [debouncedSearchTerm])

    return (
        <main>
            <header>
                <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
            </header>
        </main>
    );
};

export default Home;
