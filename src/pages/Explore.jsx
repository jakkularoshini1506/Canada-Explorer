
import { useState } from "react";
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  TextField,
  Chip,
} from "@mui/material";

import destinations from "../data/destinations";

function Explore() {
  const [selectedSeason, setSelectedSeason] = useState("Summer");
  const [search, setSearch] = useState("");
  const [selectedActivity, setSelectedActivity] = useState("All");

  const seasons = ["Spring", "Summer", "Autumn", "Winter"];

  const activities = [
    "All",
    "Hiking",
    "Skiing",
    "Sightseeing",
    "Photography",
    "Nature walks",
  ];

  const filteredDestinations = destinations.filter((place) => {
    const matchesSeason = place.season.includes(selectedSeason);

    const matchesSearch =
      place.name.toLowerCase().includes(search.toLowerCase()) ||
      place.city.toLowerCase().includes(search.toLowerCase());

    const matchesActivity =
      selectedActivity === "All" ||
      place.activities.includes(selectedActivity);

    return matchesSeason && matchesSearch && matchesActivity;
  });

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Typography variant="h3" fontWeight="bold" gutterBottom>
          Explore Canada 🇨🇦
        </Typography>

        <Typography color="text.secondary">
          Discover beautiful destinations for every season.
        </Typography>
      </Box>

      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Choose your season
      </Typography>

      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 4 }}>
        {seasons.map((season) => (
          <Button
            key={season}
            variant={
              selectedSeason === season ? "contained" : "outlined"
            }
            onClick={() => setSelectedSeason(season)}
          >
            {season}
          </Button>
        ))}
      </Box>

      <TextField
        fullWidth
        label="Search destination or province"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        sx={{ mb: 3 }}
      />

      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Filter by activity
      </Typography>

      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 4 }}>
        {activities.map((activity) => (
          <Chip
            key={activity}
            label={activity}
            clickable
            color={selectedActivity === activity ? "primary" : "default"}
            variant={selectedActivity === activity ? "filled" : "outlined"}
            onClick={() => setSelectedActivity(activity)}
          />
        ))}
      </Box>

      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Recommended destinations
      </Typography>

      {filteredDestinations.length === 0 ? (
        <Typography color="text.secondary" sx={{ py: 3 }}>
          No destinations found. Try another season or search.
        </Typography>
      ) : (
        <Grid container spacing={3}>
          {filteredDestinations.map((place) => (
            <Grid item xs={12} sm={6} md={4} key={place.id}>
              <Card
  sx={{ height: "100%", cursor: "pointer" }}
  onClick={() => window.location.href = `/destination/${place.id}`}
>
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

                  <Typography color="text.secondary" sx={{ mb: 1 }}>
                    {place.city}
                  </Typography>

                  <Typography variant="body2" sx={{ mb: 2 }}>
                    {place.description}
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
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}

export default Explore;
