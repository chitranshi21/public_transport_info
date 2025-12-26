# Deutsche Bahn API Authentication Guide

## Understanding Client ID and Client Secret

Deutsche Bahn API uses **OAuth-style authentication** with two credentials:
- **Client ID** - Your application identifier
- **Client Secret** - Your application password (keep this secure!)

Unlike other APIs that use a single API key, DB requires both credentials for authentication.

## How to Use Both Credentials

### Method 1: Basic Authentication (Recommended)

This is the most common method for Deutsche Bahn APIs:

```javascript
const clientId = import.meta.env.VITE_DB_CLIENT_ID;
const clientSecret = import.meta.env.VITE_DB_CLIENT_SECRET;

// Combine credentials into Base64-encoded string
const basicAuth = btoa(`${clientId}:${clientSecret}`);

const response = await fetch('https://apis.deutschebahn.com/db-api-marketplace/apis/station-data/v2/stations', {
  headers: {
    'Authorization': `Basic ${basicAuth}`,
    'Accept': 'application/json'
  }
});

const data = await response.json();
```

### Method 2: Bearer Token (Alternative)

Some DB APIs accept just the Client ID as a Bearer token:

```javascript
const clientId = import.meta.env.VITE_DB_CLIENT_ID;

const response = await fetch('https://apis.deutschebahn.com/db-api-marketplace/apis/station-data/v2/stations', {
  headers: {
    'Authorization': `Bearer ${clientId}`,
    'Accept': 'application/json'
  }
});

const data = await response.json();
```

## Setting Up Your Environment

### 1. Create your `.env` file:

```bash
cp .env.example .env
```

### 2. Add BOTH credentials to `.env`:

```env
# Germany - Deutsche Bahn API
# Get both from: My Applications > Your App Name
VITE_DB_CLIENT_ID=abc123def456ghi789
VITE_DB_CLIENT_SECRET=xyz987uvw654rst321
```

**Important:**
- Copy the **entire** Client ID (usually a long alphanumeric string)
- Copy the **entire** Client Secret (usually even longer)
- Don't add quotes around the values
- Keep the Client Secret private - never commit it to version control!

### 3. Accessing in your code:

```javascript
// Read from environment variables
const clientId = import.meta.env.VITE_DB_CLIENT_ID;
const clientSecret = import.meta.env.VITE_DB_CLIENT_SECRET;

// Verify they're loaded
if (!clientId || !clientSecret) {
  console.error('Deutsche Bahn credentials not configured!');
}
```

## Finding Your Credentials in DB Portal

1. **Login** to https://developers.deutschebahn.com/db-api-marketplace/login

2. **Go to "My Applications"** or "Meine Anwendungen"

3. **Click on your application name**

4. **You'll see:**
   ```
   Client ID: abc123def456ghi789jkl012mno345pq
   Client Secret: xyz987uvw654rst321abc456def789ghi (click to reveal)
   ```

5. **Copy both values** to your `.env` file

## Testing Your Setup

### Test with curl:

```bash
# Replace YOUR_CLIENT_ID and YOUR_CLIENT_SECRET with your actual credentials
curl -u "YOUR_CLIENT_ID:YOUR_CLIENT_SECRET" \
  https://apis.deutschebahn.com/db-api-marketplace/apis/station-data/v2/stations

# Or with Basic auth header:
echo -n "YOUR_CLIENT_ID:YOUR_CLIENT_SECRET" | base64
# Copy the output and use it:
curl -H "Authorization: Basic PASTE_BASE64_HERE" \
  https://apis.deutschebahn.com/db-api-marketplace/apis/station-data/v2/stations
```

### Test in JavaScript (Browser Console):

```javascript
// Open your app in browser, then in console:
const clientId = import.meta.env.VITE_DB_CLIENT_ID;
const clientSecret = import.meta.env.VITE_DB_CLIENT_SECRET;

console.log('Client ID:', clientId ? '✓ Configured' : '✗ Missing');
console.log('Client Secret:', clientSecret ? '✓ Configured' : '✗ Missing');

// Test actual API call
const auth = btoa(`${clientId}:${clientSecret}`);
fetch('https://apis.deutschebahn.com/db-api-marketplace/apis/station-data/v2/stations?searchstring=Berlin', {
  headers: { 'Authorization': `Basic ${auth}` }
})
  .then(res => res.json())
  .then(data => console.log('✓ API Response:', data))
  .catch(err => console.error('✗ API Error:', err));
```

## Common Issues

### Error: "Invalid credentials" or "401 Unauthorized"

**Solutions:**
- ✅ Verify you copied the entire Client ID and Secret (no truncation)
- ✅ Check for extra spaces or line breaks
- ✅ Make sure you subscribed to the specific API in the DB portal
- ✅ Confirm your account is verified (check email)
- ✅ Try regenerating your credentials in the DB portal

### Error: "403 Forbidden"

**Solutions:**
- ✅ Subscribe to the API you're trying to access
- ✅ Check if you're on the correct pricing tier (free vs paid)
- ✅ Verify the API endpoint URL is correct

### Error: Client Secret not visible in portal

**Solutions:**
- ✅ Click "Show" or "Reveal" button next to Client Secret
- ✅ If you can't see it, regenerate your application credentials
- ✅ Make sure you're viewing the correct application

### Environment variables not loading

**Solutions:**
- ✅ Restart your dev server after creating/editing `.env`
- ✅ Make sure `.env` is in the project root (same level as `package.json`)
- ✅ Use `VITE_` prefix (required for Vite to expose variables)
- ✅ Don't use quotes around values in `.env` file

## API Endpoints Available

Once authenticated, you can access:

### Station Data API
```
GET /db-api-marketplace/apis/station-data/v2/stations
GET /db-api-marketplace/apis/station-data/v2/stations/{id}
```

### Timetables API
```
GET /db-api-marketplace/apis/timetables/v1/station/{evaNo}
GET /db-api-marketplace/apis/timetables/v1/plan/{evaNo}/{date}/{hour}
```

### Fahrplan-Free API (Journey Planning)
```
GET /db-api-marketplace/apis/fahrplan-free/v1/arrivalBoard
GET /db-api-marketplace/apis/fahrplan-free/v1/departureBoard
GET /db-api-marketplace/apis/fahrplan-free/v1/journeyDetails
```

## Security Best Practices

1. **Never commit `.env` to git** - It's already in `.gitignore`
2. **Keep Client Secret private** - Don't share it publicly
3. **Use environment variables** - Never hardcode credentials in source code
4. **Rotate credentials if compromised** - Regenerate in DB portal
5. **Use different credentials** for dev/staging/production

## Example: Complete Integration

Here's a complete example of fetching stations from Deutsche Bahn:

```javascript
// src/services/deutscheBahnApi.js

const DB_BASE_URL = 'https://apis.deutschebahn.com';

// Helper to create auth header
const getAuthHeader = () => {
  const clientId = import.meta.env.VITE_DB_CLIENT_ID;
  const clientSecret = import.meta.env.VITE_DB_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error('Deutsche Bahn credentials not configured');
  }

  const basicAuth = btoa(`${clientId}:${clientSecret}`);
  return `Basic ${basicAuth}`;
};

// Fetch stations
export const searchStations = async (searchTerm) => {
  try {
    const response = await fetch(
      `${DB_BASE_URL}/db-api-marketplace/apis/station-data/v2/stations?searchstring=${encodeURIComponent(searchTerm)}`,
      {
        headers: {
          'Authorization': getAuthHeader(),
          'Accept': 'application/json'
        }
      }
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data.result || [];
  } catch (error) {
    console.error('Error fetching DB stations:', error);
    throw error;
  }
};

// Fetch departures
export const getDepartures = async (stationId) => {
  try {
    const response = await fetch(
      `${DB_BASE_URL}/db-api-marketplace/apis/timetables/v1/station/${stationId}`,
      {
        headers: {
          'Authorization': getAuthHeader(),
          'Accept': 'application/json'
        }
      }
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching departures:', error);
    throw error;
  }
};
```

## Resources

- **API Portal**: https://developers.deutschebahn.com
- **API Catalog**: https://developers.deutschebahn.com/db-api-marketplace/apis/product
- **My Applications**: https://developers.deutschebahn.com/db-api-marketplace/my-applications
- **API Documentation**: Check each specific API for detailed docs

## Need More Help?

1. Check the specific API documentation in the DB portal
2. Review the API's test console/sandbox
3. Contact DB support through the developer portal
4. Check the status page for API outages

---

**Summary:**
- Deutsche Bahn uses **two** credentials: Client ID + Client Secret
- Add **both** to your `.env` file
- Use **Basic Authentication** (most common): `Authorization: Basic base64(clientId:clientSecret)`
- Alternative: Use Client ID as **Bearer token**
- Always keep your Client Secret private!
