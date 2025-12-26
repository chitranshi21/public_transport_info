import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { getDepartures } from '../services/transportApi';
import './DepartureBoard.css';

const DepartureBoard = ({ country, station }) => {
  const [departures, setDepartures] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);

  useEffect(() => {
    if (country && station) {
      fetchDepartures();
      // Auto-refresh every 30 seconds
      const interval = setInterval(fetchDepartures, 30000);
      return () => clearInterval(interval);
    }
  }, [country, station]);

  const fetchDepartures = () => {
    setLoading(true);
    getDepartures(country, station)
      .then((data) => {
        setDepartures(data);
        setLastUpdate(new Date());
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching departures:', error);
        setLoading(false);
      });
  };

  const getStatusColor = (status) => {
    if (status.toLowerCase().includes('on time') || status.toLowerCase().includes('good')) {
      return 'status-good';
    } else if (status.toLowerCase().includes('delay') || status.toLowerCase().includes('minor')) {
      return 'status-warning';
    } else {
      return 'status-bad';
    }
  };

  if (!station) {
    return (
      <div className="departure-board-placeholder">
        <p>Select a station to view departures</p>
      </div>
    );
  }

  return (
    <div className="departure-board">
      <div className="board-header">
        <div>
          <h3>Live Departures</h3>
          <p className="station-info">{station.name}, {station.city}</p>
        </div>
        {lastUpdate && (
          <div className="last-update">
            Last updated: {lastUpdate.toLocaleTimeString()}
          </div>
        )}
      </div>

      {loading && departures.length === 0 ? (
        <div className="loading">Loading departures...</div>
      ) : (
        <div className="departures-table">
          <div className="table-header">
            <div className="col-time">Time</div>
            <div className="col-line">Line</div>
            <div className="col-destination">Destination</div>
            <div className="col-platform">Platform</div>
            <div className="col-status">Status</div>
          </div>
          <div className="table-body">
            {departures.map((departure) => (
              <div key={departure.id} className="departure-row">
                <div className="col-time">
                  <span className="time">{departure.departure}</span>
                  {departure.delay > 0 && (
                    <span className="delay">+{departure.delay}min</span>
                  )}
                </div>
                <div className="col-line">
                  <span className="line-badge">{departure.line}</span>
                </div>
                <div className="col-destination">{departure.destination}</div>
                <div className="col-platform">
                  <span className="platform-badge">{departure.platform}</span>
                </div>
                <div className="col-status">
                  <span className={`status-badge ${getStatusColor(departure.status)}`}>
                    {departure.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

DepartureBoard.propTypes = {
  country: PropTypes.string.isRequired,
  station: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    city: PropTypes.string.isRequired,
  }),
};

export default DepartureBoard;
