
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import ExploreIcon from "@mui/icons-material/Explore";
import FavoriteIcon from "@mui/icons-material/Favorite";

function Navbar() {
  return (
    <AppBar position="sticky" elevation={1}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <ExploreIcon />
          <Typography variant="h6" fontWeight="bold">
            Canada Explorer
          </Typography>
        </Box>

        <Box>
          <Button color="inherit" component={RouterLink} to="/">
            Explore
          </Button>

          <Button
            color="inherit"
            component={RouterLink}
            to="/favorites"
            startIcon={<FavoriteIcon />}
          >
            Favorites
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;