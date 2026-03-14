import React from "react";

const CountryDiv = ({ img, name, population }) => {
  return (
    <div className="countryDiv">
      <img src={img} alt="" />
      <h2>Name: {name} </h2>
      <h3>Population: {population} </h3>
    </div>
  );
};

export default CountryDiv;
