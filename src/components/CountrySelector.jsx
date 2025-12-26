import { useState } from 'react';
import PropTypes from 'prop-types';
import './CountrySelector.css';

const CountrySelector = ({ countries, selectedCountry, onSelectCountry }) => {
  return (
    <div className="country-selector">
      <h2>Select a Country</h2>
      <div className="country-grid">
        {countries.map((country) => (
          <button
            key={country.id}
            className={`country-card ${selectedCountry === country.id ? 'active' : ''}`}
            onClick={() => onSelectCountry(country.id)}
          >
            <span className="flag">{country.flag}</span>
            <span className="country-name">{country.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

CountrySelector.propTypes = {
  countries: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      flag: PropTypes.string.isRequired,
    })
  ).isRequired,
  selectedCountry: PropTypes.string,
  onSelectCountry: PropTypes.func.isRequired,
};

export default CountrySelector;
