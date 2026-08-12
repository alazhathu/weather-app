const butt = document.getElementById('chkBtn');
console.log(butt);

function toFahrenheit(celsius) {
  return Math.round((celsius * 9/5) + 32);
}

function getCoordinates(city) {
  return fetch('https://geocoding-api.open-meteo.com/v1/search?name=' + city)
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      if (!data.results) {
        throw new Error('Unknown city');
      }
      const lat = data.results[0].latitude;
      const lon = data.results[0].longitude;
      return { latitude: lat, longitude: lon };
    });
}

function checkWeather() {
  const cityInput = document.getElementById('cityInput');
  const city = cityInput.value;
  const result = document.getElementById('result');

    if (city === "") {
    result.textContent = "Please enter a city name";
    return;
  }

  getCoordinates(city).then(function(coords) {
   fetch('https://api.open-meteo.com/v1/forecast?latitude=' + coords.latitude + '&longitude=' + coords.longitude + '&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=auto')
  .then(function(response) {
    return response.json();
  })
  .then(function(data) {
    const temp = data.current_weather.temperature;

    const fahrenheitToggle = document.getElementById('fahrenheitToggle');
    
    let displayTemp = temp;
    let unit = '°C';

    if (fahrenheitToggle.checked) {
    displayTemp = toFahrenheit(temp);
    unit = '°F';
    }

result.textContent = 'Temperature: ' + displayTemp + unit;
    result.textContent = 'Temperature: ' + displayTemp + unit;

    const dates = data.daily.time;
    const highs = data.daily.temperature_2m_max;
    const lows = data.daily.temperature_2m_min;

    const table = document.getElementById('forecastTable');
    table.innerHTML = '<tr><th>Date</th><th>High</th><th>Low</th></tr>';
    
for (let i = 0; i < dates.length; i++) {
  let dayHigh = highs[i];
  let dayLow = lows[i];

  if (fahrenheitToggle.checked) {
    dayHigh = toFahrenheit(dayHigh);
    dayLow = toFahrenheit(dayLow);
  }

  const row = document.createElement('tr');
  row.innerHTML = '<td>' + dates[i] + '</td><td>' + dayHigh + unit + '</td><td>' + dayLow + unit + '</td>';
  table.appendChild(row);
}
  });
  }).catch(function(error) {
    result.textContent = error.message;
  });
}

butt.addEventListener('click', checkWeather);

const cityInput = document.getElementById('cityInput');
cityInput.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    checkWeather();
  }
});