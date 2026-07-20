import Box from "@mui/material/Box";
import React from "react";
import BannerImg from "../../assets/stu.jpg";

const HeroImg = () => {
  return (
    <>
      <Box
        sx={{
          width: "100%",
          
        }}
      >
        <img src={BannerImg} alt="banner-img" style={{ width: "100%" }} />
      </Box>
    </>
  );
};

export default HeroImg;
