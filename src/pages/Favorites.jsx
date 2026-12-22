
import {
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Box,
} from "@mui/material";

import { Link as RouterLink } from "react-router-dom";
import FavoriteIcon from "@mui/icons-material/Favorite";
import destinations from "../data/destinations";
import { useFavorites } from "../context/FavoritesContext";

function Favorites() {
  const { favorites, toggleFavorite } = useFavorites();

  const favoritePlaces = destinations.filter((place) =>
    favorites.includes(place.id)
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        My Favourite Places ❤️
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Your saved Canadian destinations.
      </Typography>

      {favoritePlaces.length === 0 ? (
        <Box sx={{ textAlign: "center", py: 5 }}>
          <Typography gutterBottom>
            You haven't saved any destinations yet.
          </Typography>

          <Button component={RouterLink} to="/" variant="contained">
            Explore destinations
          </Button>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {favoritePlaces.map((place) => (
            <Grid item xs={12} sm={6} md={4} key={place.id}>
              <Card>
                <CardMedia
                  component="img"
                  height="190"
                  image={place.image}
                  alt={place.name}
                />

                <CardContent>
                  <Typography variant="h6" fontWeight="bold">
                    {place.name}
                  </Typography>

                  <Typography color="text.secondary" sx={{ mb: 2 }}>
                    {place.city}
                  </Typography>

                  <Button
                    component={RouterLink}
                    to={`/destination/${place.id}`}
                  >
                    View details
                  </Button>

                  <Button
                    color="error"
                    startIcon={<FavoriteIcon />}
                    onClick={() => toggleFavorite(place.id)}
                  >
                    Remove
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}

export default Favorites;

