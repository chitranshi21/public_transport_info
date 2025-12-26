// Test script for Deutsche Bahn API
// Run with: node test-db-api.js

const CLIENT_ID = '3f3b245d810045d96e23057d8b5bbdeb';
const CLIENT_SECRET = '64cffd89f444a3bc736e4fe6244ca312';

async function testDBAPI() {
  console.log('Testing Deutsche Bahn API...\n');

  // DB API uses specific header names, not Basic Auth
  const headers = {
    'DB-Client-Id': CLIENT_ID,
    'DB-Api-Key': CLIENT_SECRET,
    'Accept': 'application/json'
  };

  try {
    // Test 1: Search for Berlin Hauptbahnhof
    console.log('Test 1: Searching for Berlin Hauptbahnhof...');
    const stationResponse = await fetch(
      'https://api.deutschebahn.com/stada/v2/stations?searchstring=Berlin%20Hauptbahnhof',
      {
        headers: headers
      }
    );

    console.log('Status:', stationResponse.status, stationResponse.statusText);

    if (stationResponse.ok) {
      const stationData = await stationResponse.json();
      console.log('✓ Success! Found stations:', stationData.result?.length || 0);

      if (stationData.result && stationData.result.length > 0) {
        const station = stationData.result[0];
        console.log('\nFirst station:');
        console.log('  Name:', station.name);
        console.log('  Number:', station.number);
        console.log('  EVA Numbers:', station.evaNumbers?.map(e => e.number).join(', '));

        // Test 2: Get timetable for this station
        if (station.evaNumbers && station.evaNumbers.length > 0) {
          const evaNumber = station.evaNumbers[0].number;
          console.log('\nTest 2: Getting timetable for EVA number:', evaNumber);

          const now = new Date();
          const dateStr = now.toISOString().split('T')[0].replace(/-/g, '').slice(2); // Format: YYMMDD
          const hour = now.getHours();

          const timetableUrl = `https://api.deutschebahn.com/timetables/v1/plan/${evaNumber}/${dateStr}/${hour}`;
          console.log('URL:', timetableUrl);

          const timetableResponse = await fetch(timetableUrl, {
            headers: headers
          });

          console.log('Timetable Status:', timetableResponse.status, timetableResponse.statusText);

          if (timetableResponse.ok) {
            const timetableData = await timetableResponse.json();
            console.log('✓ Success! Found trains:', timetableData.s?.length || 0);

            if (timetableData.s && timetableData.s.length > 0) {
              console.log('\nFirst 3 departures:');
              timetableData.s.slice(0, 3).forEach((train, i) => {
                const dep = train.dp || train.ar;
                console.log(`  ${i + 1}. ${train.c || 'Train'} ${train.n || ''} to ${train.dp?.ppth?.split('|').pop() || 'Unknown'}`);
                console.log(`     Time: ${dep?.pt} Platform: ${dep?.pp || 'TBA'}`);
              });
            }
          } else {
            const errorText = await timetableResponse.text();
            console.log('✗ Timetable Error:', errorText);
          }
        }
      }
    } else {
      const errorText = await stationResponse.text();
      console.log('✗ Error:', errorText);
    }
  } catch (error) {
    console.error('✗ Exception:', error.message);
  }
}

testDBAPI();
