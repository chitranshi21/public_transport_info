# European Public Transport Info 🚆

A React-based web application that displays real-time public transport information from multiple European countries. This app integrates with various European transport APIs to provide live departure information, station details, and transit updates.

## Features

- 🌍 **Multi-Country Support**: France (SNCF), Germany (Deutsche Bahn), Netherlands (NS), and UK (Transport for London)
- 🚉 **Station Selection**: Browse and select from major stations in each country
- ⏱️ **Live Departures**: Real-time departure boards with status updates
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- 🎨 **Modern UI**: Clean, intuitive interface with gradient backgrounds and smooth animations
- 🔄 **Auto-Refresh**: Departure information auto-updates every 30 seconds

## Technologies Used

- **React** - Frontend framework
- **Vite** - Build tool and development server
- **CSS3** - Styling with Grid and Flexbox
- **European Transport APIs** - Data sources from multiple countries

## Project Structure

```
public_transport_info/
├── src/
│   ├── components/
│   │   ├── CountrySelector.jsx       # Country selection component
│   │   ├── CountrySelector.css
│   │   ├── StationList.jsx           # Station listing component
│   │   ├── StationList.css
│   │   ├── DepartureBoard.jsx        # Live departures display
│   │   └── DepartureBoard.css
│   ├── services/
│   │   └── transportApi.js           # API integration layer
│   ├── App.jsx                       # Main app component
│   ├── App.css                       # Global app styles
│   ├── main.jsx                      # Entry point
│   └── index.css                     # Base styles
├── public/                           # Static assets
├── .env.example                      # Template for environment variables
├── package.json                      # Dependencies
└── README.md                         # This file
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory**:
   ```bash
   cd public_transport_info
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and visit:
   ```
   http://localhost:5173
   ```

### Building for Production

To create a production build:

```bash
npm run build
```

The build output will be in the `dist/` directory.

To preview the production build:

```bash
npm run preview
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

---

## How to Get API Keys - Detailed Guide

Currently, the app uses **mock data** for demonstration purposes. To integrate real APIs and access live transport data, follow these detailed instructions:

### 🇫🇷 1. France - SNCF (Navitia API)

**Navitia** is the API platform that powers SNCF and many French transport networks.

#### Registration Steps:

1. **Visit the Navitia website**:
   - URL: https://www.navitia.io/

2. **Create an account**:
   - Click on "Sign Up" or "S'inscrire" in the top-right corner
   - URL: https://www.navitia.io/inscription

3. **Fill in the registration form**:
   - Email address
   - Password
   - Accept the terms of service
   - Click "Create Account"

4. **Verify your email**:
   - Check your inbox for a verification email from Navitia
   - Click the verification link

5. **Log in to your account**:
   - URL: https://www.navitia.io/login

6. **Access your API key**:
   - After logging in, go to "My Account" or "Mon Compte"
   - Navigate to "My Keys" or "Mes Clés"
   - You'll find your API token/key listed there
   - Copy the API key (it looks like: `a1b2c3d4-e5f6-7890-abcd-ef1234567890`)

7. **API Documentation**:
   - Main docs: https://doc.navitia.io
   - Playground/Test: https://playground.navitia.io
   - API base URL: `https://api.navitia.io/v1/`

#### API Details:
- **Free Tier**: 150,000 requests/month, 5,000 requests/day
- **Rate Limits**: 5 requests/second
- **Coverage**: All French public transport (SNCF trains, regional buses, metros)
- **Data Available**: Journey planning, real-time updates, station info, schedules

---

### 🇩🇪 2. Germany - Deutsche Bahn API

Deutsche Bahn provides APIs for German railway and public transport data.

#### Registration Steps:

1. **Visit the DB API Marketplace**:
   - URL: https://developers.deutschebahn.com

2. **Create a developer account**:
   - Click "Register" or "Registrieren" in the top-right corner
   - Registration URL: https://developers.deutschebahn.com/db-api-marketplace/register

3. **Fill in the registration form**:
   - Email address
   - Username
   - Password
   - Company/Organization (optional, can put "Personal" or "Individual")
   - Accept terms and conditions
   - Complete CAPTCHA if required
   - Click "Register"

4. **Verify your email**:
   - Check your inbox for verification email
   - Click the confirmation link

5. **Log in to the developer portal**:
   - URL: https://developers.deutschebahn.com/db-api-marketplace/login

6. **Subscribe to APIs**:
   - Browse available APIs: https://developers.deutschebahn.com/db-api-marketplace/apis/product
   - Popular APIs to subscribe to:
     - **Timetables API** - Train schedules and real-time data
     - **Station Data API** - Station information
     - **Fahrplan-Free API** - Journey planning
   - Click "Subscribe" on each API you want to use
   - Select the "Freemium" or "Free" tier

7. **Get your API key**:
   - Go to "My Applications" or "Meine Anwendungen"
   - Click "Create Application" if you haven't already
   - Give your application a name (e.g., "Public Transport App")
   - After creating, you'll see your API credentials:
     - **Client ID** (this is your API key)
     - **Client Secret** (keep this secure)
   - Copy the API key

8. **API Documentation**:
   - Main portal: https://developers.deutschebahn.com/db-api-marketplace/apis/product
   - API catalog: https://developer.deutschebahn.com/store/
   - Base URL: `https://apis.deutschebahn.com/`

#### API Details:
- **Free Tier**: Available for most APIs with rate limits
- **Rate Limits**: Varies by API (typically 1,000-10,000 requests/day)
- **Coverage**: ~75% of German public transport
- **Data Available**: Train schedules, real-time delays, platform info, station search

---

### 🇳🇱 3. Netherlands - NS API (Dutch Railways)

NS (Nederlandse Spoorwegen) provides excellent APIs for Dutch public transport.

#### Registration Steps:

1. **Visit the NS API portal**:
   - URL: https://www.ns.nl/en/travel-information/ns-api

2. **Create an NS account** (if you don't have one):
   - Click "Register" or "Registreren"
   - Registration URL: https://www.ns.nl/en/account/create

3. **Request API access**:
   - Log in to your NS account
   - Navigate to the API section: https://apiportal.ns.nl/
   - Click "Register" or "Request Access"

4. **Fill in the API access form**:
   - Purpose of use (e.g., "Educational project", "Public transport app")
   - Application name
   - Description of your project
   - Expected usage (number of requests)
   - Accept the API terms of use

5. **Wait for approval**:
   - API access is usually granted within 1-2 business days
   - You'll receive an email confirmation

6. **Get your API key**:
   - Log in to the API Portal: https://apiportal.ns.nl/
   - Go to "My Applications" or "Mijn Applicaties"
   - Click on your application
   - Your **Primary Key** is your API key (looks like: `abc123def456ghi789jkl012mno345pq`)
   - Copy the API key

7. **API Documentation**:
   - Portal: https://apiportal.ns.nl/
   - Documentation: https://apiportal.ns.nl/docs/services/
   - Important endpoints:
     - Stations API
     - Departures API
     - Travel Advice API (journey planning)
     - Disruptions API

#### API Details:
- **Free Tier**: Yes, generous limits for personal/educational use
- **Rate Limits**: Not publicly disclosed, but generous for free tier
- **Coverage**: All Dutch trains, many regional buses and metros
- **Data Available**: Real-time departures, journey planning, disruptions, prices
- **Authentication**: API key sent as `Ocp-Apim-Subscription-Key` header

---

### 🇬🇧 4. UK - Transport for London (TfL) API

TfL provides comprehensive APIs for London's public transport network.

#### Registration Steps:

1. **Visit the TfL API portal**:
   - URL: https://api.tfl.gov.uk

2. **Create a TfL developer account**:
   - Click "Register" in the top navigation
   - Registration URL: https://api-portal.tfl.gov.uk/signup

3. **Fill in the registration form**:
   - Email address
   - Password
   - First name and last name
   - Accept terms and conditions
   - Click "Sign Up"

4. **Verify your email**:
   - Check inbox for TfL verification email
   - Click the verification link

5. **Log in to your account**:
   - URL: https://api-portal.tfl.gov.uk/login

6. **Get your API key**:
   - After logging in, you'll be redirected to your profile page
   - Your API credentials will be displayed:
     - **app_key** (this is your API key)
   - Alternatively, go to "Products" → "500 Requests per min" (free tier)
   - Subscribe to this product
   - Your API key will be shown in your profile or subscription details
   - Copy the API key

7. **API Documentation**:
   - Main documentation: https://api.tfl.gov.uk
   - API reference: https://api-portal.tfl.gov.uk/api-details
   - Swagger docs: https://api.tfl.gov.uk/swagger/ui/index.html
   - Base URL: `https://api.tfl.gov.uk/`

#### API Details:
- **Free Tier**: 500 requests per minute
- **Rate Limits**: 500 req/min for registered users, 50 req/min for anonymous
- **Coverage**: London Underground, buses, DLR, Overground, TfL Rail, River Bus
- **Data Available**: Live arrivals, line status, journey planning, disruptions
- **Authentication**: API key as query parameter `?app_key=YOUR_KEY`

---

## Setting Up Environment Variables

After obtaining your API keys, configure them in your project:

1. **Copy the example environment file**:
   ```bash
   cp .env.example .env
   ```

2. **Edit the `.env` file** and add your API keys:
   ```env
   # France - SNCF/Navitia API
   VITE_SNCF_API_KEY=your_navitia_api_key_here

   # Germany - Deutsche Bahn API
   VITE_DB_API_KEY=your_db_api_key_here

   # Netherlands - NS API
   VITE_NS_API_KEY=your_ns_api_key_here

   # UK - Transport for London API
   VITE_TFL_API_KEY=your_tfl_api_key_here
   ```

3. **Update the API service file**:
   - Open `src/services/transportApi.js`
   - Replace mock data with real API calls using the environment variables:
     ```javascript
     const apiKey = import.meta.env.VITE_SNCF_API_KEY;
     ```

4. **Restart your development server**:
   ```bash
   npm run dev
   ```

---

## Additional API Resources

### Other European Transport APIs

If you want to expand to other countries:

#### 🇨🇭 Switzerland - SBB (Swiss Federal Railways)
- **Portal**: https://data.sbb.ch
- **Open Data**: https://opentransportdata.swiss
- **Free Access**: Yes, comprehensive data available
- **No API key required** for most open data feeds

#### 🇪🇸 Spain - TMB (Barcelona Metro)
- **Portal**: https://www.tmb.cat/en/barcelona-transport/open-data
- **GTFS Data**: Available for download
- **Registration**: Check TMB website for API access

#### 🇮🇪 Ireland - Transport for Ireland
- **Portal**: https://www.transportforireland.ie/
- **Developer Hub**: https://developer.nationaltransport.ie/
- **Free Access**: Yes, GTFS and real-time feeds available

#### 🇳🇴 Norway - Entur (Best Practice Example)
- **Portal**: https://developer.entur.org/
- **GraphQL API**: https://api.entur.org/journey-planner/v2/graphql
- **Free Access**: Yes, very generous free tier
- **Best real-time architecture** in Europe

#### 🇸🇪 Sweden - Trafiklab
- **Portal**: https://www.trafiklab.se/
- **API Catalog**: https://www.trafiklab.se/api
- **Free Tier**: 30,000 requests/month
- **Coverage**: Stockholm, Gothenburg, Malmö

---

## API Integration Checklist

- [ ] Register for Navitia API (France) - https://www.navitia.io/inscription
- [ ] Register for Deutsche Bahn API (Germany) - https://developers.deutschebahn.com/db-api-marketplace/register
- [ ] Register for NS API (Netherlands) - https://apiportal.ns.nl/
- [ ] Register for TfL API (UK) - https://api-portal.tfl.gov.uk/signup
- [ ] Copy `.env.example` to `.env`
- [ ] Add all API keys to `.env` file
- [ ] Update `src/services/transportApi.js` with real API calls
- [ ] Test each API connection
- [ ] Implement error handling for API failures
- [ ] Add rate limiting to respect API quotas

---

## API Response Examples

### France (Navitia)
```bash
curl -H "Authorization: YOUR_API_KEY" \
  https://api.navitia.io/v1/coverage/sncf/stop_areas
```

### Germany (Deutsche Bahn)
```bash
curl -H "Authorization: Bearer YOUR_API_KEY" \
  https://apis.deutschebahn.com/db-api-marketplace/apis/timetables/v1/station/8011160
```

### Netherlands (NS)
```bash
curl -H "Ocp-Apim-Subscription-Key: YOUR_API_KEY" \
  https://gateway.apiportal.ns.nl/reisinformatie-api/api/v2/stations
```

### UK (TfL)
```bash
curl https://api.tfl.gov.uk/Line/Mode/tube?app_key=YOUR_API_KEY
```

---

## Troubleshooting

### API Key Not Working
- Double-check that you've copied the entire API key
- Ensure there are no extra spaces or quotes
- Verify your account is activated and email is confirmed
- Check that you've subscribed to the correct API tier

### Rate Limit Errors
- Monitor your API usage in the respective portals
- Implement caching to reduce API calls
- Consider upgrading to paid tiers if needed

### CORS Errors
- Use the provided CORS proxy in development
- For production, set up a backend proxy server
- Some APIs require server-side calls (cannot be called from browser)

### No Data Returned
- Verify the API endpoint URL is correct
- Check API documentation for required parameters
- Ensure your API key has access to the requested data
- Look at browser console for detailed error messages

---

## Features to Add

Future enhancements could include:

- [ ] Journey planning between stations
- [ ] Service disruption alerts
- [ ] Favorite stations
- [ ] Route maps
- [ ] Price information
- [ ] Multi-modal transport (buses, trams, ferries)
- [ ] Cross-border journey planning
- [ ] Offline mode with cached data
- [ ] Push notifications for delays
- [ ] Historical data and analytics

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the MIT License.

## Acknowledgments

- **European Transport Operators** for providing open APIs
- **GTFS Community** for standardized transit data formats
- **Navitia**, **Deutsche Bahn**, **NS**, and **TfL** for their excellent developer documentation

## Support

For issues or questions:

- Check the API documentation links above
- Review the EU Public Transport APIs reference document
- Open an issue in the repository

## Development Notes

- The app uses a **CORS proxy** for API calls in development
- Mock data is provided for all countries to demonstrate functionality
- Real-time updates simulate the behavior of actual transit APIs
- Responsive design tested on various screen sizes
- Remember to keep your `.env` file private and never commit it to version control

---

**Built with ❤️ for European travelers and backpackers**
