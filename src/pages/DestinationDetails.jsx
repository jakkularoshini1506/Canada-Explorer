
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Button,
  Chip,
  Box,
} from "@mui/material";

import destinations from "../data/destinations";

function DestinationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const place = destinations.find(
    (destination) => destination.id === Number(id)
  );

  if (!place) {
    return (
      <Container sx={{ py: 4 }}>
        <Typography variant="h5">
          Destination not found.
        </Typography>
        <Button onClick={() => navigate("/")}>
          Back to Explore
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Button onClick={() => navigate("/")}>
        ← Back to Explore
      </Button>

      <Card sx={{ mt: 3 }}>
        <CardMedia
          component="img"
          height="350"
          image={place.image}
          alt={place.name}
        />

        <CardContent>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            {place.name}
          </Typography>

          <Typography color="text.secondary" gutterBottom>
            {place.city}, Canada
          </Typography>

          <Typography sx={{ my: 2 }}>
            {place.description}
          </Typography>

          <Typography variant="h6" gutterBottom>
            Best seasons
          </Typography>

          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 3 }}>
            {place.season.map((season) => (
              <Chip key={season} label={season} color="primary" />
            ))}
          </Box>

          <Typography variant="h6" gutterBottom>
            Activities
          </Typography>

          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            {place.activities.map((activity) => (
              <Chip key={activity} label={activity} />
            ))}
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}

export default DestinationDetails;
