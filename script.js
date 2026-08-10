const butt = document.getElementById('chkBtn');
console.log(butt);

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
    const high = data.daily.temperature_2m_max[0];
    const low = data.daily.temperature_2m_min[0];
    result.textContent = 'Temperature: ' + temp + '°C (High: ' + high + '°C, Low: ' + low + '°C)';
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