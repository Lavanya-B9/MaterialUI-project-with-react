import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import React from "react";
import HeroText from "./HeroText";
import HeroImg from "./HeroImg";

const Hero = () => {
  return (
    <>
      <Stack
        direction="row"
        spacing={3}
        sx={{ justifyContent: "space-between", 
          display:{xs:"block",sm:"block",md:"flex"}
        }}
      >
        <Box sx={{ flex: "2" }}>
          <HeroText />
        </Box>
        <Box sx={{ flex: "1" }}>
          <HeroImg />
        </Box>
      </Stack>
    </>
  );
};

export default Hero;
