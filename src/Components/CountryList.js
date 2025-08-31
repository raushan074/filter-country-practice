import React from 'react';

function CountryList({filterCountry}) {
  return (
    <section>
      <ul className="card country-list" data-testid="countryList">
         {
            filterCountry.map ( (country, index) =>{
                return (
                       <li key={index} className="pa-10 pl-20">{country}</li>
                )
            })
         }
      </ul>
    </section>
  );
}

export default CountryList;
