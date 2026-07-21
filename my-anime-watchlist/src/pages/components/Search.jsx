import React from 'react';
import "./component.css"

const Search = ({searchTerm, setSearchTerm}) => {
    return (
        <div>
            <div className="search-container">
                <img src={"search.svg"} alt="search"/>

                <input className="search-input"
                       type={"text"}
                       placeholder={"Search through thousands of anime"}
                       value={searchTerm}
                       onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>
    );
};

export default Search;