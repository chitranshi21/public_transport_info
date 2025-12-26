# Deutsche Bahn API Troubleshooting

## Error: "401 Unauthorized - Invalid client id or secret"

This error means the Deutsche Bahn API isn't accepting your credentials. Here's how to fix it:

## Step 1: Verify You've Subscribed to the APIs

**IMPORTANT:** Having an application with Client ID and Secret is NOT enough. You must **subscribe** to each specific API you want to use.

### How to Subscribe:

1. **Login** to https://developers.deutschebahn.com/db-api-marketplace/login

2. **Go to API Catalog**:
   - URL: https://developers.deutschebahn.com/db-api-marketplace/apis/product

3. **Subscribe to these APIs** (you need to do this for EACH API):

   #### a) Station Data API (v2)
   - Find it in the catalog or go directly to:
     https://developers.deutschebahn.com/db-api-marketplace/apis/product/station-data/api
   - Click **"Subscribe"**
   - Select your application from the dropdown
   - Choose **"Freemium"** or **"Free"** tier
   - Click **"Subscribe"**

   #### b) Timetables API
   - Find: https://developers.deutschebahn.com/db-api-marketplace/apis/product/timetables/api
   - Click **"Subscribe"**
   - Select your application
   - Choose **"Free"** tier
   - Click **"Subscribe"**

   #### c) Fahrplan-Free API (Optional, for journey planning)
   - Find: https://developers.deutschebahn.com/db-api-marketplace/apis/product/fahrplan-free/api
   - Click **"Subscribe"**
   - Select your application
   - Choose **"Free"** tier
   - Click **"Subscribe"**

4. **Verify Subscriptions**:
   - Go to "My Subscriptions" or "Meine Abonnements"
   - You should see all the APIs you just subscribed to
   - Each should show status: "Active" or "Aktiv"

## Step 2: Verify Your Credentials

1. **Go to**: https://developers.deutschebahn.com/db-api-marketplace/my-applications

2. **Click on your application name**

3. **Check your credentials**:
   - Client ID should be visible
   - Client Secret - click "Show" to reveal it
   - Copy them EXACTLY (no spaces, no extra characters)

4. **Update your `.env` file**:
   ```env
   VITE_DB_CLIENT_ID=your_exact_client_id_here
   VITE_DB_CLIENT_SECRET=your_exact_client_secret_here
   ```

## Step 3: Restart Your Dev Server

After subscribing to APIs and updating credentials:

```bash
# Stop the server (Ctrl+C or Command+C)
# Then restart:
npm run dev
```

Environment variables are only loaded when the server starts!

## Step 4: Test Again

Open your browser to http://localhost:5173 and:
1. Select **Germany 🇩🇪**
2. Wait for stations to load
3. Click on a station
4. Check browser console (F12) for any errors

## Common Issues

### "No subscriptions found"
- **Fix**: Subscribe to the APIs (see Step 1 above)
- You MUST subscribe even though you have an application

### "Invalid credentials" even after subscribing
- **Fix**: Try regenerating your credentials:
  1. Go to "My Applications"
  2. Click your application
  3. Look for "Regenerate" or "Reset" button
  4. Copy the NEW credentials to `.env`
  5. Restart dev server

### "403 Forbidden"
- **Fix**: You're subscribed but might be on wrong tier
- Check your subscription tier is "Free" or "Freemium"

### Credentials have spaces or quotes
- **Fix**: In `.env`, don't use quotes:
  ```env
  # WRONG:
  VITE_DB_CLIENT_ID="abc123"

  # CORRECT:
  VITE_DB_CLIENT_ID=abc123
  ```

## Alternative: Try Different Auth Method

Some Deutsche Bahn APIs accept just the Client ID as a Bearer token:

Edit `src/services/deutscheBahnApi.js` and try this alternative:

```javascript
// Change this line in getAuthHeader():
return `Basic ${basicAuth}`;

// To this:
return `Bearer ${clientId}`;
```

## Still Not Working?

### Check DB API Status
- Visit: https://developers.deutschebahn.com
- Look for any system status messages or outages

### Verify with curl

Test your credentials directly:

```bash
# Replace with your actual credentials
CLIENT_ID="your_client_id"
CLIENT_SECRET="your_client_secret"

# Test with Basic Auth
curl -u "$CLIENT_ID:$CLIENT_SECRET" \
  "https://apis.deutschebahn.com/db-api-marketplace/apis/station-data/v2/stations?searchstring=Berlin"

# Or test with Bearer token
curl -H "Authorization: Bearer $CLIENT_ID" \
  "https://apis.deutschebahn.com/db-api-marketplace/apis/station-data/v2/stations?searchstring=Berlin"
```

If curl works but the app doesn't, the issue is in the app code.
If curl also fails with 401, the issue is with credentials/subscriptions.

## Quick Checklist

- [ ] Logged into DB developer portal
- [ ] Created an application
- [ ] Got Client ID and Client Secret
- [ ] **Subscribed to Station Data API v2** ← MOST COMMON ISSUE
- [ ] **Subscribed to Timetables API** ← MOST COMMON ISSUE
- [ ] Verified subscriptions show as "Active"
- [ ] Copied credentials to `.env` (no quotes, no spaces)
- [ ] Restarted dev server
- [ ] Tried both Basic Auth and Bearer token methods

## Need Help?

If you've done all the above and it still doesn't work:

1. Check the exact error message in browser console (F12)
2. Verify your subscription status in DB portal
3. Try creating a NEW application in DB portal
4. Contact DB support through their developer portal

---

**Most Common Fix:** Subscribe to the APIs in the DB portal!
