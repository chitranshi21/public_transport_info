# API Setup Guide - Quick Reference

This guide provides direct links and step-by-step instructions to get API keys for European public transport data.

## Quick Links to Registration Pages

| Country | Provider | Registration URL | Time to Get Key |
|---------|----------|------------------|-----------------|
| 🇫🇷 France | Navitia (SNCF) | https://www.navitia.io/inscription | ~5 minutes (instant) |
| 🇩🇪 Germany | Deutsche Bahn | https://developers.deutschebahn.com/db-api-marketplace/register | ~10 minutes (instant) |
| 🇳🇱 Netherlands | NS API | https://apiportal.ns.nl/ | 1-2 business days |
| 🇬🇧 UK | Transport for London | https://api-portal.tfl.gov.uk/signup | ~5 minutes (instant) |

---

## Step-by-Step Instructions

### 🇫🇷 France - Navitia API

**Direct Links:**
- Registration: https://www.navitia.io/inscription
- Login: https://www.navitia.io/login
- Documentation: https://doc.navitia.io
- Playground: https://playground.navitia.io

**Steps:**
1. Go to https://www.navitia.io/inscription
2. Enter email and password → Click "Create Account"
3. Verify email (check inbox)
4. Login at https://www.navitia.io/login
5. Click "My Account" → "My Keys"
6. Copy your API token (format: `a1b2c3d4-e5f6-7890-abcd-ef1234567890`)

**Free Tier:**
- 150,000 requests/month
- 5,000 requests/day
- 5 requests/second

**Test Your Key:**
```bash
curl -H "Authorization: YOUR_API_KEY" \
  https://api.navitia.io/v1/coverage
```

---

### 🇩🇪 Germany - Deutsche Bahn API

**Direct Links:**
- Registration: https://developers.deutschebahn.com/db-api-marketplace/register
- Login: https://developers.deutschebahn.com/db-api-marketplace/login
- API Catalog: https://developers.deutschebahn.com/db-api-marketplace/apis/product

**Steps:**
1. Go to https://developers.deutschebahn.com/db-api-marketplace/register
2. Fill in:
   - Email, Username, Password
   - Company: "Personal" or "Individual" (if not a company)
   - Accept terms → Complete CAPTCHA → Register
3. Verify email (check inbox)
4. Login at https://developers.deutschebahn.com/db-api-marketplace/login
5. Go to "My Applications" → "Create Application"
6. Name your app (e.g., "Public Transport App")
7. Subscribe to APIs:
   - Browse: https://developers.deutschebahn.com/db-api-marketplace/apis/product
   - Recommended APIs:
     - **Timetables API** (train schedules)
     - **Station Data API** (station info)
     - **Fahrplan-Free API** (journey planning)
   - Click "Subscribe" → Select "Free" tier
8. Go to "My Applications" → View your app
9. Copy "Client ID" (this is your API key)

**Free Tier:**
- 1,000-10,000 requests/day (varies by API)
- Covers ~75% of German transport

**Test Your Key:**
```bash
curl -H "Authorization: Bearer YOUR_API_KEY" \
  https://apis.deutschebahn.com/db-api-marketplace/apis/station-data/v2/stations
```

---

### 🇳🇱 Netherlands - NS API

**Direct Links:**
- NS Account Registration: https://www.ns.nl/en/account/create
- API Portal: https://apiportal.ns.nl/
- Documentation: https://apiportal.ns.nl/docs/services/

**Steps:**
1. Create NS account at https://www.ns.nl/en/account/create
2. Verify email
3. Go to API Portal: https://apiportal.ns.nl/
4. Click "Register" or "Sign In"
5. Click "Request Access" or "Create Application"
6. Fill in the form:
   - Application name: "Public Transport App"
   - Purpose: "Educational project" or "Public transport information"
   - Description: Brief description of your use case
   - Expected usage: "Low" or specific number
   - Accept terms of use
7. Submit and wait for approval (usually 1-2 business days)
8. You'll receive an email when approved
9. Login to https://apiportal.ns.nl/
10. Go to "My Applications" → Click your app
11. Copy "Primary Key" (format: `abc123def456ghi789jkl012mno345pq`)

**Free Tier:**
- Generous for personal/educational use
- Real-time data included

**Test Your Key:**
```bash
curl -H "Ocp-Apim-Subscription-Key: YOUR_API_KEY" \
  https://gateway.apiportal.ns.nl/reisinformatie-api/api/v2/stations
```

---

### 🇬🇧 UK - Transport for London API

**Direct Links:**
- Registration: https://api-portal.tfl.gov.uk/signup
- Login: https://api-portal.tfl.gov.uk/login
- Documentation: https://api.tfl.gov.uk
- Swagger Docs: https://api.tfl.gov.uk/swagger/ui/index.html

**Steps:**
1. Go to https://api-portal.tfl.gov.uk/signup
2. Fill in:
   - Email, Password
   - First name, Last name
   - Accept terms → Click "Sign Up"
3. Verify email (check inbox)
4. Login at https://api-portal.tfl.gov.uk/login
5. After login, you'll see your profile page
6. Your API key is displayed as "app_key"
7. Alternatively:
   - Go to "Products"
   - Subscribe to "500 Requests per min" (free tier)
   - View your subscription to see the API key
8. Copy your API key

**Free Tier:**
- 500 requests per minute (very generous!)
- No daily limit on free tier

**Test Your Key:**
```bash
curl "https://api.tfl.gov.uk/Line/Mode/tube?app_key=YOUR_API_KEY"
```

---

## Environment Setup

After getting your API keys:

1. **Copy the example file:**
   ```bash
   cd public_transport_info
   cp .env.example .env
   ```

2. **Edit `.env` and paste your keys:**
   ```env
   VITE_SNCF_API_KEY=your_navitia_key_here
   VITE_DB_API_KEY=your_deutsche_bahn_key_here
   VITE_NS_API_KEY=your_ns_key_here
   VITE_TFL_API_KEY=your_tfl_key_here
   ```

3. **Restart the dev server:**
   ```bash
   npm run dev
   ```

---

## Common Issues

### "Invalid API Key" Error
- ✅ Check for extra spaces or quotes when copying
- ✅ Verify email is confirmed
- ✅ For DB: Make sure you subscribed to the specific API
- ✅ For NS: Wait for approval email (can take 1-2 days)

### "Rate Limit Exceeded"
- ✅ Check your usage in the API portal
- ✅ Add caching to reduce requests
- ✅ Respect the free tier limits:
  - France: 5,000 req/day
  - Germany: 1,000-10,000 req/day
  - Netherlands: Generous (monitor usage)
  - UK: 500 req/min (very high)

### CORS Errors
- ✅ Some APIs require server-side calls
- ✅ Use the CORS proxy in development (already configured)
- ✅ For production, set up a backend proxy

---

## API Priority

If you want to start with just one API:

1. **🥇 UK (TfL)** - Easiest to get, instant access, highest rate limit
2. **🥈 France (Navitia)** - Instant access, great documentation, widely used
3. **🥉 Germany (DB)** - Instant but requires subscribing to specific APIs
4. **Netherlands (NS)** - Requires approval, but worth the wait for excellent data

---

## Testing Your Setup

Run these commands to verify each API works:

### France (Navitia)
```bash
curl -H "Authorization: YOUR_NAVITIA_KEY" \
  "https://api.navitia.io/v1/coverage/sncf/places?q=paris"
```

### Germany (Deutsche Bahn)
```bash
curl -H "Authorization: Bearer YOUR_DB_KEY" \
  "https://apis.deutschebahn.com/db-api-marketplace/apis/station-data/v2/stations?searchstring=Berlin"
```

### Netherlands (NS)
```bash
curl -H "Ocp-Apim-Subscription-Key: YOUR_NS_KEY" \
  "https://gateway.apiportal.ns.nl/reisinformatie-api/api/v2/stations?q=Amsterdam"
```

### UK (TfL)
```bash
curl "https://api.tfl.gov.uk/Line/Mode/tube/Status?app_key=YOUR_TFL_KEY"
```

If you get JSON responses, you're all set! 🎉

---

## Next Steps

1. ✅ Get at least one API key working
2. ✅ Update `src/services/transportApi.js` with real API calls
3. ✅ Test the app with live data
4. ✅ Implement error handling
5. ✅ Add caching to reduce API calls
6. ✅ Expand to more countries as needed

---

## Additional Resources

- **GTFS Data**: https://gtfs.org (10,000+ transit agencies)
- **European APIs List**: https://github.com/public-transport/european-transport-operators
- **Navitia Playground**: https://playground.navitia.io (test queries without coding)
- **TfL API Explorer**: https://api.tfl.gov.uk (interactive documentation)

---

**Need Help?**

Check the main README.md for detailed troubleshooting and integration instructions.

**Happy coding! 🚆**
