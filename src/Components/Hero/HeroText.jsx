import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import React from "react";
import HeroDivider from "./HeroDivider";

const HeroText = () => {
  return (
    <>
      <Box
        sx={{
          height: "500px",
          width: "100%",
          display: "flex",
          // flexDirection: "column",
          justifyContent: "center",
          alignItems: "start",
          gap: "40px",
          marginTop: "100px",
          height:{xs:"100%",sm:"100%"},
          marginTop:{xs:"20px",sm:"20px"}
        }}
      >
        <Box>
          <HeroDivider />
        </Box>

        {/* <Box sx={{marginLeft:'50px'}}>
          <Button variant="contained" sx={{ marginRight: "20px" }}>
            Register
          </Button>
          <Button variant="contained">Get Started</Button>
        </Box> */}
      </Box>
    </>
  );
};

export default HeroText;
