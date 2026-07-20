import React from "react";
import FirstChart from "./FirstChart";
import SecondChart from "./SecondChart";
import Stack from "@mui/material/Stack";
import ThirdChart from "./ThirdChart";

const MainChart = () => {
  return (
    <>
      <Stack direction="row"
      sx={{display:{xs:"block",sm:"block",md:"flex",lg:"flex"}}}>
        <FirstChart />
        <SecondChart />
        <ThirdChart />
      </Stack>
    </>
  );
};

export default MainChart;
