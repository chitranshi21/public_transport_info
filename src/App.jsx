import { useState } from 'react';
import CountrySelector from './components/CountrySelector';
import StationList from './components/StationList';
import DepartureBoard from './components/DepartureBoard';
import { getCountries } from './services/transportApi';
import './App.css';

function App() {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedStation, setSelectedStation] = useState(null);
  const countries = getCountries();

  const handleCountrySelect = (countryId) => {
    setSelectedCountry(countryId);
    setSelectedStation(null); // Reset station when country changes
  };

  const handleStationSelect = (station) => {
    setSelectedStation(station);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🚆 European Public Transport Info</h1>
        <p className="subtitle">Real-time departure information from across Europe</p>
      </header>

      <main className="app-main">
        <CountrySelector
          countries={countries}
          selectedCountry={selectedCountry}
          onSelectCountry={handleCountrySelect}
        />

        {selectedCountry && (
          <StationList
            country={selectedCountry}
            onSelectStation={handleStationSelect}
          />
        )}

        {selectedCountry && (
          <DepartureBoard
            country={selectedCountry}
            station={selectedStation}
          />
        )}
      </main>

      <footer className="app-footer">
        <div className="footer-content">
          <p>
            <strong>Note:</strong> This app uses mock data for demonstration.
            To use real APIs, register for API keys:
          </p>
          <ul className="api-links">
            <li>🇫🇷 France: <a href="https://www.navitia.io/" target="_blank" rel="noopener noreferrer">Navitia (SNCF)</a></li>
            <li>🇩🇪 Germany: <a href="https://developers.deutschebahn.com" target="_blank" rel="noopener noreferrer">Deutsche Bahn</a></li>
            <li>🇳🇱 Netherlands: <a href="https://www.ns.nl/en/travel-information/ns-api" target="_blank" rel="noopener noreferrer">NS API</a></li>
            <li>🇬🇧 UK: <a href="https://api.tfl.gov.uk" target="_blank" rel="noopener noreferrer">Transport for London</a></li>
          </ul>
        </div>
      </footer>
    </div>
  );
}

export default App;
