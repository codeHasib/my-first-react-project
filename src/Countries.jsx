import React, { Suspense } from "react";
import CountryList from "./CountryList";

const Countries = ({ fetchCountries, searchedCountry }) => {
  return (
    <div className="countryParent">
      <Suspense fallback={<p>Loading...</p>}>
        <CountryList
          searchCountry={searchedCountry}
          fetchCountries={fetchCountries}
        ></CountryList>
      </Suspense>
    </div>
  );
};

export default Countries;
