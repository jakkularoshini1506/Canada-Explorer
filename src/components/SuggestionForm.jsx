
import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
} from "@mui/material";

function SuggestionForm() {
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (interest.trim().length < 3) {
      setMessage("Please enter at least 3 characters.");
      return;
    }

    setMessage("Thank you! Your destination interest has been submitted.");
    setInterest("");
  }

  return (
    <Paper sx={{ p: 3, mt: 5, borderRadius: 3 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        What would you like to explore?
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 2 }}>
        Tell us what kind of Canadian experience interests you.
      </Typography>

      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Your travel interest"
          placeholder="Example: Mountain hiking"
          value={interest}
          onChange={(event) => {
            setInterest(event.target.value);
            setMessage("");
          }}
          error={interest.length > 0 && interest.trim().length < 3}
          helperText={
            interest.length > 0 && interest.trim().length < 3
              ? "Enter at least 3 characters."
              : "Enter an activity or travel interest."
          }
          sx={{ mb: 2 }}
        />

        <Button type="submit" variant="contained">
          Submit
        </Button>
      </Box>

      {message && (
        <Alert
          severity={message.startsWith("Thank you") ? "success" : "error"}
          sx={{ mt: 2 }}
        >
          {message}
        </Alert>
      )}
    </Paper>
  );
}

export default SuggestionForm;
