// Transport API Service
// This file contains API integration for multiple European transport systems

import { getDBStations, getDBDepartures } from './deutscheBahnApi';

const CORS_PROXY = 'https://api.allorigins.win/raw?url=';

// API Configuration
const API_CONFIG = {
  france: {
    name: 'France (SNCF)',
    baseUrl: 'https://api.navitia.io/v1',
    // Note: Users need to register at https://www.navitia.io/ to get API key
    requiresAuth: true,
    authType: 'header', // Authorization: YOUR_API_KEY
    endpoints: {
      coverage: '/coverage',
      journeys: '/coverage/sncf/journeys',
      stations: '/coverage/sncf/places'
    }
  },
  germany: {
    name: 'Germany (Deutsche Bahn)',
    baseUrl: 'https://apis.deutschebahn.com',
    // Note: Deutsche Bahn uses Client ID and Client Secret (OAuth-style)
    // Register at: https://developers.deutschebahn.com/db-api-marketplace/register
    requiresAuth: true,
    authType: 'oauth', // Uses both Client ID and Client Secret
    endpoints: {
      stations: '/db-api-marketplace/apis/station-data/v2/stations',
      timetables: '/db-api-marketplace/apis/timetables/v1',
      fahrplan: '/db-api-marketplace/apis/fahrplan-free/v1'
    }
  },
  netherlands: {
    name: 'Netherlands (NS)',
    baseUrl: 'https://gateway.apiportal.ns.nl',
    // Note: Users need to register at https://www.ns.nl/en/travel-information/ns-api
    requiresAuth: true,
    authType: 'subscription-key', // Ocp-Apim-Subscription-Key header
    endpoints: {
      stations: '/reisinformatie-api/api/v2/stations',
      departures: '/reisinformatie-api/api/v2/departures'
    }
  },
  uk: {
    name: 'UK (Transport for London)',
    baseUrl: 'https://api.tfl.gov.uk',
    requiresAuth: false,
    authType: 'query-param', // ?app_key=YOUR_KEY
    endpoints: {
      lines: '/Line/Mode/tube',
      arrivals: '/StopPoint/{stopId}/Arrivals'
    }
  }
};

// Mock data for demonstration (since real APIs require registration)
const MOCK_DATA = {
  france: {
    stations: [
      { id: 1, name: 'Paris Gare du Nord', city: 'Paris', country: 'France' },
      { id: 2, name: 'Paris Gare de Lyon', city: 'Paris', country: 'France' },
      { id: 3, name: 'Lyon Part-Dieu', city: 'Lyon', country: 'France' },
      { id: 4, name: 'Marseille Saint-Charles', city: 'Marseille', country: 'France' }
    ],
    departures: [
      {
        id: 1,
        line: 'TGV 6607',
        destination: 'Lyon Part-Dieu',
        departure: '14:30',
        platform: '12',
        status: 'On Time',
        delay: 0
      },
      {
        id: 2,
        line: 'TGV 6841',
        destination: 'Marseille',
        departure: '15:15',
        platform: '8',
        status: 'Delayed',
        delay: 10
      },
      {
        id: 3,
        line: 'TER 17234',
        destination: 'Reims',
        departure: '14:45',
        platform: '5',
        status: 'On Time',
        delay: 0
      }
    ]
  },
  germany: {
    stations: [
      { id: 1, name: 'Berlin Hauptbahnhof', city: 'Berlin', country: 'Germany' },
      { id: 2, name: 'München Hauptbahnhof', city: 'Munich', country: 'Germany' },
      { id: 3, name: 'Hamburg Hauptbahnhof', city: 'Hamburg', country: 'Germany' },
      { id: 4, name: 'Frankfurt (Main) Hbf', city: 'Frankfurt', country: 'Germany' }
    ],
    departures: [
      {
        id: 1,
        line: 'ICE 1001',
        destination: 'München Hbf',
        departure: '16:20',
        platform: '14',
        status: 'On Time',
        delay: 0
      },
      {
        id: 2,
        line: 'IC 2274',
        destination: 'Hamburg Hbf',
        departure: '16:35',
        platform: '7',
        status: 'On Time',
        delay: 0
      },
      {
        id: 3,
        line: 'RE 3',
        destination: 'Potsdam',
        departure: '16:42',
        platform: '3',
        status: 'Delayed',
        delay: 5
      }
    ]
  },
  netherlands: {
    stations: [
      { id: 1, name: 'Amsterdam Centraal', city: 'Amsterdam', country: 'Netherlands' },
      { id: 2, name: 'Rotterdam Centraal', city: 'Rotterdam', country: 'Netherlands' },
      { id: 3, name: 'Utrecht Centraal', city: 'Utrecht', country: 'Netherlands' },
      { id: 4, name: 'Den Haag Centraal', city: 'The Hague', country: 'Netherlands' }
    ],
    departures: [
      {
        id: 1,
        line: 'Intercity 2831',
        destination: 'Rotterdam Centraal',
        departure: '13:45',
        platform: '5b',
        status: 'On Time',
        delay: 0
      },
      {
        id: 2,
        line: 'Sprinter 4031',
        destination: 'Utrecht Centraal',
        departure: '13:52',
        platform: '8a',
        status: 'On Time',
        delay: 0
      },
      {
        id: 3,
        line: 'Intercity 1931',
        destination: 'Den Haag Centraal',
        departure: '14:00',
        platform: '11b',
        status: 'Delayed',
        delay: 3
      }
    ]
  },
  uk: {
    stations: [
      { id: 1, name: 'King\'s Cross St. Pancras', city: 'London', country: 'UK' },
      { id: 2, name: 'Oxford Circus', city: 'London', country: 'UK' },
      { id: 3, name: 'Victoria', city: 'London', country: 'UK' },
      { id: 4, name: 'Liverpool Street', city: 'London', country: 'UK' }
    ],
    departures: [
      {
        id: 1,
        line: 'Northern Line',
        destination: 'High Barnet',
        departure: '2 min',
        platform: 'Northbound',
        status: 'Good Service',
        delay: 0
      },
      {
        id: 2,
        line: 'Piccadilly Line',
        destination: 'Cockfosters',
        departure: '4 min',
        platform: 'Northbound',
        status: 'Good Service',
        delay: 0
      },
      {
        id: 3,
        line: 'Circle Line',
        destination: 'Edgware Road',
        departure: '6 min',
        platform: 'Westbound',
        status: 'Minor Delays',
        delay: 2
      }
    ]
  }
};

// Get stations - uses real API for Germany, mock data for others
export const getStations = async (country) => {
  // Use real Deutsche Bahn API for Germany
  if (country === 'germany') {
    try {
      console.log('Fetching real German stations...');
      const stations = await getDBStations();
      return stations;
    } catch (error) {
      console.error('Failed to fetch German stations, using mock data:', error);
      return MOCK_DATA[country]?.stations || [];
    }
  }

  // Mock data for other countries
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_DATA[country]?.stations || []);
    }, 500);
  });
};

export const getDepartures = async (country, station) => {
  // Use real Deutsche Bahn API for Germany
  if (country === 'germany' && station) {
    try {
      console.log('Fetching real German departures for station:', station);

      // Get EVA number from station data
      const evaNumber = station.evaNumbers?.[0]?.number || station.rawData?.evaNumbers?.[0]?.number;

      if (!evaNumber) {
        console.warn('No EVA number found for station, using mock data');
        return MOCK_DATA[country]?.departures || [];
      }

      const departures = await getDBDepartures(evaNumber);
      return departures;
    } catch (error) {
      console.error('Failed to fetch German departures, using mock data:', error);
      return MOCK_DATA[country]?.departures || [];
    }
  }

  // Mock data for other countries
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_DATA[country]?.departures || []);
    }, 800);
  });
};

export const getCountries = () => {
  return [
    { id: 'france', name: 'France (SNCF)', flag: '🇫🇷' },
    { id: 'germany', name: 'Germany (Deutsche Bahn)', flag: '🇩🇪' },
    { id: 'netherlands', name: 'Netherlands (NS)', flag: '🇳🇱' },
    { id: 'uk', name: 'UK (Transport for London)', flag: '🇬🇧' }
  ];
};

// Real API integration (requires API keys)
export const fetchRealTimeData = async (country, apiKey) => {
  // This would be used when users have API keys
  // For now, we use mock data
  console.log(`Real API call would be made for ${country} with key ${apiKey}`);
  return getDepartures(country);
};

// ============================================================================
// REAL API INTEGRATION EXAMPLES
// ============================================================================
// Uncomment and use these when you have your API keys configured in .env

/*
// Example: Deutsche Bahn API call with Client ID and Client Secret
const fetchDeutscheBahnStations = async () => {
  const clientId = import.meta.env.VITE_DB_CLIENT_ID;
  const clientSecret = import.meta.env.VITE_DB_CLIENT_SECRET;

  // Method 1: Basic Authentication (most common for DB API)
  const basicAuth = btoa(`${clientId}:${clientSecret}`);

  const response = await fetch(
    'https://apis.deutschebahn.com/db-api-marketplace/apis/station-data/v2/stations',
    {
      headers: {
        'Authorization': `Basic ${basicAuth}`,
        'Accept': 'application/json'
      }
    }
  );

  return await response.json();
};

// Alternative Method 2: Using Client ID as Bearer token (if API requires it)
const fetchDeutscheBahnAlternative = async () => {
  const clientId = import.meta.env.VITE_DB_CLIENT_ID;

  const response = await fetch(
    'https://apis.deutschebahn.com/db-api-marketplace/apis/station-data/v2/stations',
    {
      headers: {
        'Authorization': `Bearer ${clientId}`,
        'Accept': 'application/json'
      }
    }
  );

  return await response.json();
};

// Example: France (Navitia) API call
const fetchNavitiaStations = async () => {
  const apiKey = import.meta.env.VITE_SNCF_API_KEY;

  const response = await fetch(
    'https://api.navitia.io/v1/coverage/sncf/places?q=paris',
    {
      headers: {
        'Authorization': apiKey,
        'Accept': 'application/json'
      }
    }
  );

  return await response.json();
};

// Example: Netherlands (NS) API call
const fetchNSStations = async () => {
  const apiKey = import.meta.env.VITE_NS_API_KEY;

  const response = await fetch(
    'https://gateway.apiportal.ns.nl/reisinformatie-api/api/v2/stations',
    {
      headers: {
        'Ocp-Apim-Subscription-Key': apiKey,
        'Accept': 'application/json'
      }
    }
  );

  return await response.json();
};

// Example: UK (TfL) API call
const fetchTfLLines = async () => {
  const apiKey = import.meta.env.VITE_TFL_API_KEY;

  const response = await fetch(
    `https://api.tfl.gov.uk/Line/Mode/tube?app_key=${apiKey}`
  );

  return await response.json();
};
*/

export { API_CONFIG };
