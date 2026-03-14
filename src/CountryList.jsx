import React from "react";
import { use } from "react";
import CountryDiv from "./CountryDiv";

const CountryList = ({ fetchCountries, searchCountry }) => {
  const countries = use(fetchCountries);
  const searchCountries = countries.filter((country) =>
    country.name.common.toLowerCase().includes(searchCountry),
  );
  let newCountries = searchCountry ? searchCountries : countries;
  console.log(newCountries);
  return (
    <>
      {newCountries.length > 0 ? (
        newCountries.map((country, index) => (
          <CountryDiv
            key={index}
            name={country.name.common}
            img={country.flags.png}
            population={country.population}
          ></CountryDiv>
        ))
      ) : (
        <h1>No country found!!</h1>
      )}
    </>
  );
};

export default CountryList;
