import Stack from "@mui/material/Stack";
import React from "react";
import FirstCard from "./FirstCard";
import SecondCard from "./SecondCard";
import ThirdCard from "./ThirdCard";

const CardDisplay = () => {
  return (
    <>
      <Stack direction="row" sx={{ gap: "30px", margin: "100px",
        display:{xs:"block",sm:"flex",md:"flex",lg:"flex"}
       }}>
        <FirstCard />
        <SecondCard />
        <ThirdCard />
      </Stack>
    </>
  );
};

export default CardDisplay;
