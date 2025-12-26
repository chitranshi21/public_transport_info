// Deutsche Bahn API Service
// Real-time integration with German railway API

const DB_BASE_URL = 'https://apis.deutschebahn.com/db-api-marketplace/apis';

// Get authentication headers (DB uses specific header names)
const getAuthHeaders = () => {
  const clientId = import.meta.env.VITE_DB_CLIENT_ID;
  const clientSecret = import.meta.env.VITE_DB_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    console.error('Deutsche Bahn credentials not configured');
    return null;
  }

  // DB API requires these specific header names (do NOT include Accept header)
  return {
    'DB-Client-Id': clientId,
    'DB-Api-Key': clientSecret
  };
};

// Search for stations
export const searchDBStations = async (searchTerm = 'Berlin') => {
  try {
    const headers = getAuthHeaders();
    if (!headers) {
      throw new Error('Missing DB credentials');
    }

    // RIS Stations API returns all stations, we need to filter client-side
    // Use a limit parameter to reduce data transfer
    const url = `${DB_BASE_URL}/ris-stations/v1/stations?limit=1000`;

    console.log('Fetching DB stations for search:', searchTerm);

    const response = await fetch(url, {
      headers: headers
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('DB API Error:', response.status, errorText);
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log('DB API Response - Total stations:', data.total);

    // Transform and FILTER results by search term
    if (data.stations && Array.isArray(data.stations)) {
      const searchLower = searchTerm.toLowerCase();

      // Normalize search term (replace umlauts for better matching)
      const normalizedSearch = searchLower
        .replace(/ü/g, 'u')
        .replace(/ä/g, 'a')
        .replace(/ö/g, 'o')
        .replace(/ß/g, 'ss');

      const filtered = data.stations.filter(station => {
        const stationName = (station.names?.DE?.name || '').toLowerCase();
        const city = (station.address?.city || '').toLowerCase();

        // Also normalize station data for comparison
        const normalizedName = stationName
          .replace(/ü/g, 'u')
          .replace(/ä/g, 'a')
          .replace(/ö/g, 'o')
          .replace(/ß/g, 'ss');

        const normalizedCity = city
          .replace(/ü/g, 'u')
          .replace(/ä/g, 'a')
          .replace(/ö/g, 'o')
          .replace(/ß/g, 'ss');

        // Match original OR normalized versions
        return stationName.includes(searchLower) ||
               city.includes(searchLower) ||
               normalizedName.includes(normalizedSearch) ||
               normalizedCity.includes(normalizedSearch);
      });

      console.log(`Found ${filtered.length} stations matching "${searchTerm}"`);

      return filtered.slice(0, 20).map((station) => ({
        id: station.stationID,
        name: station.names?.DE?.name || 'Unknown',
        city: station.address?.city || station.names?.DE?.name?.split(' ')[0] || 'Germany',
        country: 'Germany',
        evaNumbers: station.evaNumbers || [],
        rawData: station
      }));
    }

    return [];
  } catch (error) {
    console.error('Error fetching DB stations:', error);
    throw error;
  }
};

// Get all major German stations (preset list)
export const getDBStations = async () => {
  try {
    // Get major stations
    const majorStations = [
      'Berlin Hauptbahnhof',
      'München Hauptbahnhof',
      'Hamburg Hauptbahnhof',
      'Frankfurt (Main) Hauptbahnhof',
      'Köln Hauptbahnhof',
      'Stuttgart Hauptbahnhof'
    ];

    const allStations = [];

    for (const stationName of majorStations) {
      const stations = await searchDBStations(stationName);
      if (stations.length > 0) {
        allStations.push(stations[0]); // Take first match
      }
    }

    return allStations;
  } catch (error) {
    console.error('Error getting DB stations:', error);
    // Return fallback data
    return [
      { id: 1, name: 'Berlin Hauptbahnhof', city: 'Berlin', country: 'Germany' },
      { id: 2, name: 'München Hauptbahnhof', city: 'Munich', country: 'Germany' },
      { id: 3, name: 'Hamburg Hauptbahnhof', city: 'Hamburg', country: 'Germany' },
      { id: 4, name: 'Frankfurt (Main) Hbf', city: 'Frankfurt', country: 'Germany' }
    ];
  }
};

// Get timetable/departures for a station
export const getDBDepartures = async (evaNumber) => {
  try {
    const headers = getAuthHeaders();
    if (!headers) {
      throw new Error('Missing DB credentials');
    }

    // Use Timetables API
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0].replace(/-/g, '').slice(2); // Format: YYMMDD
    const hour = now.getHours();

    const url = `${DB_BASE_URL}/timetables/v1/plan/${evaNumber}/${dateStr}/${hour}`;

    console.log('Fetching DB timetable:', url);

    const response = await fetch(url, {
      headers: headers
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('DB Timetable API Error:', response.status, errorText);
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    console.log('DB Timetable Response:', data);

    // Transform to our app's format
    if (data.s && Array.isArray(data.s)) {
      return data.s.slice(0, 10).map((train, index) => {
        const departure = train.dp || train.ar; // departure or arrival
        const plannedTime = departure?.pt || '00:00';
        const actualTime = departure?.ct || plannedTime;
        const delay = departure?.ct ? calculateDelay(plannedTime, actualTime) : 0;

        return {
          id: train.id || index + 1,
          line: `${train.c || 'Train'} ${train.n || ''}`.trim(),
          destination: train.dp?.ppth?.split('|').pop() || 'Unknown',
          departure: formatTime(plannedTime),
          platform: departure?.pp || 'TBA',
          status: delay > 0 ? 'Delayed' : 'On Time',
          delay: delay,
          rawData: train
        };
      });
    }

    return [];
  } catch (error) {
    console.error('Error fetching DB departures:', error);
    // Return mock data as fallback
    return [
      {
        id: 1,
        line: 'ICE 1001',
        destination: 'München Hbf',
        departure: formatTime(new Date().getHours() + ':20'),
        platform: '14',
        status: 'On Time',
        delay: 0
      },
      {
        id: 2,
        line: 'IC 2274',
        destination: 'Hamburg Hbf',
        departure: formatTime(new Date().getHours() + ':35'),
        platform: '7',
        status: 'On Time',
        delay: 0
      }
    ];
  }
};

// Helper: Calculate delay in minutes
const calculateDelay = (planned, actual) => {
  try {
    const plannedMin = parseInt(planned.slice(0, 2)) * 60 + parseInt(planned.slice(2, 4));
    const actualMin = parseInt(actual.slice(0, 2)) * 60 + parseInt(actual.slice(2, 4));
    return Math.max(0, actualMin - plannedMin);
  } catch {
    return 0;
  }
};

// Helper: Format time from HHMM to HH:MM
const formatTime = (time) => {
  if (typeof time === 'string' && time.length === 4) {
    return `${time.slice(0, 2)}:${time.slice(2, 4)}`;
  }
  if (time.includes(':')) {
    return time;
  }
  return time;
};

export default {
  searchDBStations,
  getDBStations,
  getDBDepartures
};
