import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { getStations } from '../services/transportApi';
import { searchDBStations } from '../services/deutscheBahnApi';
import './StationList.css';

const StationList = ({ country, onSelectStation }) => {
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedStationId, setSelectedStationId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);

  useEffect(() => {
    if (country) {
      setLoading(true);
      setSelectedStationId(null); // Reset selection when country changes
      setSearchTerm(''); // Reset search when country changes
      getStations(country)
        .then((data) => {
          setStations(data);
          setLoading(false);
        })
        .catch((error) => {
          console.error('Error fetching stations:', error);
          setLoading(false);
        });
    }
  }, [country]);

  const handleStationClick = (station) => {
    setSelectedStationId(station.id);
    onSelectStation(station);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      // If search is empty, reload default stations
      setLoading(true);
      const data = await getStations(country);
      setStations(data);
      setLoading(false);
      return;
    }

    // Only search for Germany (real API), others use filtered local data
    if (country === 'germany') {
      setSearchLoading(true);
      try {
        const results = await searchDBStations(searchTerm);
        setStations(results);
      } catch (error) {
        console.error('Search error:', error);
      } finally {
        setSearchLoading(false);
      }
    } else {
      // For other countries, filter the existing list
      const allStations = await getStations(country);
      const filtered = allStations.filter(station =>
        station.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        station.city.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setStations(filtered);
    }
  };

  if (loading) {
    return <div className="loading">Loading stations...</div>;
  }

  return (
    <div className="station-list">
      <h3>Select a Station</h3>

      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search stations (e.g., Düsseldorf, München)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button
          type="submit"
          className="search-button"
          disabled={searchLoading}
        >
          {searchLoading ? 'Searching...' : 'Search'}
        </button>
        {searchTerm && (
          <button
            type="button"
            onClick={() => {
              setSearchTerm('');
              handleSearch({ preventDefault: () => {} });
            }}
            className="clear-button"
          >
            Clear
          </button>
        )}
      </form>

      <div className="stations-grid">
        {stations.length === 0 ? (
          <div className="no-results">
            No stations found. Try a different search term.
          </div>
        ) : (
          stations.map((station) => (
            <button
              key={`${station.id}-${station.name}`}
              className={`station-card ${String(selectedStationId) === String(station.id) ? 'selected' : ''}`}
              onClick={() => handleStationClick(station)}
            >
              <div className="station-name">{station.name}</div>
              <div className="station-city">{station.city}</div>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

StationList.propTypes = {
  country: PropTypes.string.isRequired,
  onSelectStation: PropTypes.func.isRequired,
};

export default StationList;
