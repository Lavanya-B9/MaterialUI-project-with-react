import React, { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import DeleteIcon from "@mui/icons-material/Delete";
import SendIcon from "@mui/icons-material/Send";
import { createTheme, styled, ThemeProvider } from "@mui/material/styles";
import LandingPage from "./Pages/LandingPage";

const App = () => {
  const [mode, setMode] = useState("light");

  const darkTheme = createTheme({
    palette: {
      mode: mode,
    },

    
  });
  return (
    <>
      <ThemeProvider theme={darkTheme}>
        <Box sx={{ backgroundColor: "background.default" }}>
          <LandingPage mode={mode} setMode={setMode}/>
        </Box>
      </ThemeProvider>
    </>
  );
};

export default App;
