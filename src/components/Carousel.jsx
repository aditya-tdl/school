import React, { useEffect, useState, useRef } from "react";
import { Box, IconButton } from "@mui/material";
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";
import landingPage from "../assets/landing_page.jpg";

const images = [
  landingPage,
  "https://4885180.fs1.hubspotusercontent-na1.net/hubfs/4885180/Imported_Blog_Media/higher-education-content-marketing-2.png",
  "https://fileserver.teachstarter.com/thumbnails/37467-classroom-theme-ideas-thumbnail-0-600x400.png"
];

export default function Carousel() {
  const [index, setIndex] = useState(0);
  const imageCount = images.length;
  const slideRef = useRef(null);

  // Auto-slide
  useEffect(
    () => {
      const interval = setInterval(() => {
        setIndex(prev => (prev + 1) % imageCount);
      }, 3000);
      return () => clearInterval(interval);
    },
    [imageCount]
  );

  const handlePrev = () => {
    setIndex(prev => (prev - 1 + imageCount) % imageCount);
  };

  const handleNext = () => {
    setIndex(prev => (prev + 1) % imageCount);
  };

  return (
    <Box
      position="relative"
      width="100%"
      overflow="hidden"
      sx={{
        height: { xs: "250px", sm: "350px", md: "500px" },
        bgcolor: "#f9f9f9"
      }}
    >
      <Box
        ref={slideRef}
        display="flex"
        width={`${imageCount * 100}%`}
        height="100%"
        sx={{
          transition: "transform 0.6s ease-in-out",
          transform: `translateX(-${index * (100 / imageCount)}%)`
        }}
      >
        {images.map((src, i) =>
          <Box
            key={i}
            component="img"
            src={src}
            alt={`carousel-${i}`}
            sx={{
              width: `${100 / imageCount}%`,
              height: "100%",
              objectFit: "cover",
              flexShrink: 0
            }}
          />
        )}
      </Box>

      <IconButton
        onClick={handlePrev}
        sx={{
          position: "absolute",
          left: 16,
          top: "50%",
          transform: "translateY(-50%)",
          color: "white",
          backgroundColor: "rgba(0,0,0,0.4)",
          "&:hover": { backgroundColor: "rgba(0,0,0,0.6)" },
          zIndex: 1
        }}
      >
        <ArrowBackIos />
      </IconButton>

      <IconButton
        onClick={handleNext}
        sx={{
          position: "absolute",
          right: 16,
          top: "50%",
          transform: "translateY(-50%)",
          color: "white",
          backgroundColor: "rgba(0,0,0,0.4)",
          "&:hover": { backgroundColor: "rgba(0,0,0,0.6)" },
          zIndex: 1
        }}
      >
        <ArrowForwardIos />
      </IconButton>
    </Box>
  );
}
