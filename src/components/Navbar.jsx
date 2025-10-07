import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useTheme,
  useMediaQuery,
  Stack,
  Divider
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { styled, keyframes } from "@mui/system";
import { useState } from "react";
import { CancelOutlined } from "@mui/icons-material";

const gradient = keyframes`
  0% { background-position: 0% 50%; }
  100% { background-position: 100% 50%; }
`;

const GradientButton = styled(Button)(({ theme }) => ({
  background: "linear-gradient(270deg, #00c6ff, #0072ff)",
  backgroundSize: "200% 200%",
  animation: `${gradient} 3s ease infinite`,
  color: "white",
  marginLeft: theme.spacing(2),
  padding: "6px 16px",
  borderRadius: 20,
  textTransform: "none"
}));

export default function Navbar() {
  const [openDrawer, setOpenDrawer] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <>
      <AppBar position="static" sx={{
        background: "linear-gradient(to right, #0072ff, #ffffff)", // blue to white
        boxShadow: "none",
      }}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h5" sx={{ fontWeight: "bold",  }}>
            Student Attendance Management
          </Typography>

          {isMobile ? (
            <>
              <IconButton
                color="inherit"
                edge="end"
                onClick={() => setOpenDrawer(true)}
              >
                <MenuIcon sx={{ color: "blue" }} />
              </IconButton>
            </>
          ) : (
            <Box>
              <GradientButton>Login</GradientButton>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={openDrawer}
        onClose={() => setOpenDrawer(false)}
        PaperProps={{
          sx: { width: 220, background: "linear-gradient(to right, #3e90f4ff, #ffffff)", color: "#fff" }
        }}
      >
        <Stack spacing={1}>
          <Box sx={{display:"flex",justifyContent:"end",p:1,cursor:"pointer"}}>
            <CancelOutlined onClick={() => setOpenDrawer(false)} sx={{color:"#0072ff"}}/>
          </Box>
          <Box sx={{display:"flex",justifyContent:"center"}}>
            <GradientButton>Login</GradientButton>
          </Box>
          <Divider/>
        </Stack>

      </Drawer>
    </>
  );
}
