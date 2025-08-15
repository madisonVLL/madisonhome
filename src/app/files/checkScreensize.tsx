"use client"
import React, {useState, useEffect} from "react";

function detectScreenSize() {
    const [screenWidth, setScreenWidth] = useState(0);

    useEffect(() => {
      // Check if window is defined to avoid issues during SSR
      if (typeof window !== 'undefined') {
        const handleResize = () => {
          setScreenWidth(window.innerWidth);
        };

        // Set initial width on mount
        setScreenWidth(window.innerWidth);

        // Add event listener for window resize
        window.addEventListener('resize', handleResize);

        // Clean up event listener on unmount
        return () => {
          window.removeEventListener('resize', handleResize);
        };
      }
    }, []); // Empty dependency array ensures this runs once on mount

    return (
      screenWidth
    )
  }

export default detectScreenSize