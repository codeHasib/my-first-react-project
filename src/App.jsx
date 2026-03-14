import { useState } from "react";
import "./App.css";
import Countries from "./Countries";
import Search from "./Search";

const fetchCountries = fetch(
  "https://restcountries.com/v3.1/all?fields=name,cca3,capital,region,subregion,population,area,languages,currencies,flags",
).then((res) => res.json());

function App() {
  const [searchedCountry, setSearchCountry] = useState(null);
  const searchFunction = (e) => {
    const currentValue = e.target.value;
    setSearchCountry(currentValue);
  };
  return (
    <>
      <h1 className="header">Country List</h1>
      <Search searchFunction={searchFunction}></Search>
      <Countries searchedCountry={searchedCountry} fetchCountries={fetchCountries}></Countries>
    </>
  );
}

export default App;
