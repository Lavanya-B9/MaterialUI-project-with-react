import Card from "@mui/material/Card";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import ShareIcon from "@mui/icons-material/Share";

export default function HeroDivider() {
  return (
    <Card variant="outlined" sx={{ maxWidth: 660, height: 330,
      height:{xs:300,md:300},
      marginTop:{lg:"100px"}
     }}>
      <Box sx={{ p: 2 }}>
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center" }}
        >
          <Typography
            gutterBottom
            variant="h6"
            component="div"
            sx={{ fontWeight: "bold",
              fontSize:{xs:"0.8rem",md:"1rem",sm:"1rem",lg:"1.2rem"}
            }}
          >
            LEARN AI DEVELOPMENT IN
          </Typography>
          <Typography gutterBottom variant="h6" component="div">
            <ShareIcon />
          </Typography>
        </Stack>
        <Typography
          variant="h3"
          sx={{
            textTransform: "capitalize",
            paddingLeft: "50px",
            backgroundImage: "linear-gradient(to left, #FF0000 0%, blue 100%)",
            webkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            paddingTop: "10px",
            fontSize:{xs:"20px",sm:"30px",md:"40px"}
          }}
        >
          post graduate program in data science
        </Typography>
      </Box>
      <Divider />
      <Box sx={{ p: 2 }}>
        <Typography gutterBottom variant="body2">
          Select type
        </Typography>
        <Stack direction="row" spacing={1} sx={{ marginTop: "20px" }}>
          <Chip color="primary" label="Download Syllabus" size="large" />
          <Chip color="warning" label="Register" size="large" />
          <Chip color="secondary" label="Apply Now" size="large" />
        </Stack>
      </Box>
    </Card>
  );
}
