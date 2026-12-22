
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  Button,
  IconButton,
} from "@mui/material";

import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import WeatherInfo from "./WeatherInfo";

import { Link as RouterLink } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

function DestinationCard({ place }) {
  const { favorites, toggleFavorite } = useFavorites();

  const isFavorite = favorites.includes(place.id);

  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CardMedia
        component="img"
        height="190"
        image={place.image}
        alt={place.name}
      />

      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography variant="h6" fontWeight="bold">
            {place.name}
          </Typography>

          <IconButton
            color="error"
            aria-label="Save to favorites"
            onClick={() => toggleFavorite(place.id)}
          >
            {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
        </Box>

        <Typography color="text.secondary" sx={{ mb: 1 }}>
          {place.city}, Canada
        </Typography>

        <Typography variant="body2" sx={{ mb: 2 }}>
          {place.description}
        </Typography>

        <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1 }}>
          Activities
        </Typography>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {place.activities.map((activity) => (
            <Chip
              key={activity}
              label={activity}
              size="small"
            />
          ))}
        </Box>
        <WeatherInfo city={place.city} />

        <Button
          component={RouterLink}
          to={`/destination/${place.id}`}
          variant="outlined"
          fullWidth
          sx={{ mt: 2 }}
        >
          View details
        </Button>
      </CardContent>
    </Card>
  );
}

export default DestinationCard;
