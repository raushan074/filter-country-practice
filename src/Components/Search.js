import React, { useState } from 'react'
import {response} from "../response.js"

function Search({country,setCountry}) {
    
  const changeHandler =(e)=>{
      setCountry(e.target.value)
  }
    return (
      <input data-testid="filterInput" className="large" placeholder="Enter Country Name" value={country} onChange={changeHandler}/>
  	);
}

export default Search;
