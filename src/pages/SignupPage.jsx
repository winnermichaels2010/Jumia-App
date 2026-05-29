
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import { useEffect, useState } from "react";

export default function SignupPage() {
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
    username: ""
  });

  function handleInputs(e) {
    setInputValue((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function signUpUser() {
    try {
      const response = await fetch("https://fakestoreapi.com/users", {
        body: JSON.stringify({ ...inputValue, id: Math.random() }),
        method: "POST"
      });
      if (!response.ok) {
        alert("Error signing up");
        return;
      }
      const data = await response.json();
      await loginUser();
    } catch (e) {
      console.log(e);
      alert("Error signing up");
    }
  }

  async function loginUser() {
    const response = await fetch("https://fakestoreapi.com/auth/login", {
      body: JSON.stringify({
        username: inputValue.username,
        password: inputValue.password
      }),
      method: "POST"
    });
    const data = await response.json();
    return;
  }

  useEffect(() => {
    console.log(inputValue);
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "orange:500"
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          width: "100%",
          maxWidth: 400,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          borderRadius: 3
        }}
      >
        <Typography
          variant="h4"
          component="h1"
          sx={{ mb: 3, fontWeight: "bold", color: "orange.600" }}
        >
          Sign Up
        </Typography>

        <TextField
          required
          placeholder="Enter username"
          name="username"
          onChange={handleInputs}
          fullWidth
          sx={{ mb: 2 }}
        />
        <TextField
          required
          placeholder="Enter email"
          name="email"
          onChange={handleInputs}
          fullWidth
          sx={{ mb: 2 }}
        />
        <TextField
          label="Password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter password"
          name="password"
          onChange={handleInputs}
          fullWidth
          sx={{ mb: 3 }}
        />

        <Button
        
          onClick={signUpUser}
          variant="contained"
          fullWidth
          sx={{
            bgcolor: "orange.600",
            "&:hover": { bgcolor: "orange.700" },
            fontWeight: "bold"
          }}
        >
          Sign Up
        </Button>
      </Paper>
    </Box>
  );
}
