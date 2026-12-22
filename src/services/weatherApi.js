const cityCoordinates = {
  Alberta: { latitude: 51.18, longitude: -115.57 },
  Ontario: { latitude: 43.09, longitude: -79.08 },
  Quebec: { latitude: 46.81, longitude: -71.21 },
  "British Columbia": { latitude: 49.28, longitude: -123.12 },
};

export async function getWeather(city) {
  const coordinates = cityCoordinates[city];

  if (!coordinates) {
    throw new Error("Weather location not available.");
  }

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${coordinates.latitude}&longitude=${coordinates.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=auto`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to load weather information.");
  }

  const data = await response.json();

  return data.current;
}