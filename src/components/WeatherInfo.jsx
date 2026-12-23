
import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { getWeather } from "../services/weatherApi";

function WeatherInfo({ city }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadWeather() {
      try {
        setLoading(true);
        setError("");

        const result = await getWeather(city);

        console.log("Weather result:", result);

        if (active) {
          setWeather(result);
        }
      } catch (err) {
        if (active) {
          setError("Weather information unavailable.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadWeather();

    return () => {
      active = false;
    };
  }, [city]);

  if (loading) {
    return (
      <Typography variant="body2" color="text.secondary">
        Loading weather...
      </Typography>
    );
  }

  if (error) {
    return (
      <Typography variant="body2" color="error">
        {error}
      </Typography>
    );
  }

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="body2" fontWeight="bold">
        🌡️ Current temperature: {weather.temperature_2m}°C
      </Typography>

      <Typography variant="body2" color="text.secondary">
        💧 Humidity: {weather.relative_humidity_2m}%
      </Typography>

      <Typography variant="body2" color="text.secondary">
        💨 Wind: {weather.wind_speed_10m} km/h
      </Typography>
    </Box>
  );
}

export default WeatherInfo;
