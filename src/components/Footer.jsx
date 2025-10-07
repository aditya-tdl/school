import { Box, Typography, Link, Stack } from "@mui/material";

export default function Footer() {
  return (
    <Box
      sx={{
        bgcolor: "#111",
        color: "#fff",
        px: 2,
        py: 6,
        mt: 4,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4
      }}
    >
      {/* Links section */}
      <Stack
        spacing={6}
        justifyContent="center"
        flexWrap="wrap"
        textAlign="center"
        direction={{ xs: "column", sm: "row", md: "row" }}
      >
        <Box>
          <Typography variant="h6" gutterBottom>
            Company
          </Typography>
          <Link href="#" color="inherit" underline="hover" display="block">
            About Us
          </Link>
          <Link href="#" color="inherit" underline="hover" display="block">
            Careers
          </Link>
        </Box>

        <Box>
          <Typography variant="h6" gutterBottom>
            Support
          </Typography>
          <Link href="#" color="inherit" underline="hover" display="block">
            Help Center
          </Link>
          <Link href="#" color="inherit" underline="hover" display="block">
            Contact
          </Link>
        </Box>

        <Box>
          <Typography variant="h6" gutterBottom>
            Legal
          </Typography>
          <Link href="#" color="inherit" underline="hover" display="block">
            Privacy Policy
          </Link>
          <Link href="#" color="inherit" underline="hover" display="block">
            Terms of Service
          </Link>
        </Box>
      </Stack>

      {/* Copyright section */}
      <Typography variant="body2" textAlign="center">
        © 2025 StudentManager. All rights reserved.
      </Typography>
    </Box>
  );
}
