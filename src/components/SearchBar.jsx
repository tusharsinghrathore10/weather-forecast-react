import React from 'react'
import { useState } from 'react'

function SearchBar({ onSearch}) {

    const [city,setCity] = useState("");
    return (
     <div>
        <input
        type="text"
        placeholder="Enter city"
        onChange={(e) => setCity(e.target.value)}      
        />
        <button onClick={() => onSearch(city)}>Search</button>
      <p>You typed: {city}</p>
    </div>
    )
}

export default SearchBar
