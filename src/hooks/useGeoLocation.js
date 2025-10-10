import { useState } from "react";

/**
 * Custom React Hook to get the user's geographical location.
 * * @returns {object} An object containing:
 * - isLoading: boolean - True while attempting to fetch location.
 * - position: object | null - { lat, lng } object on success.
 * - error: string | null - Error message on failure.
 * - getposition: function - Function to manually trigger the location fetch.
 */
function useGeoLocation(defaultLocation = null) {
  const [isLoading, setIsLoading] = useState(false);
  const [position, setPosition] = useState(defaultLocation);
  const [error, setError] = useState(null);

  function getPosition() {
    // 1. Check if the Geolocation API is supported
    if (!navigator.geolocation) {
      setError("Your browser does not support geolocation.");
      return;
    }

    setIsLoading(true);
    setError(null);

    // 2. Fetch the current position
    navigator.geolocation.getCurrentPosition(
      // Success callback
      (pos) => {
        setPosition({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setIsLoading(false);
      },
      // Error callback
      (err) => {
        setError(err.message);
        setIsLoading(false);
      },
      // Options (optional)
      {
        enableHighAccuracy: true, // Forces the use of the device's best location methods (e.g., GPS).
        timeout: 15000, // INCREASED: Give the device 15 seconds (15000ms) to get a better fix.
        maximumAge: 0,
      }
    );
  }

  return { isLoading, position, error, getPosition };
}

export default useGeoLocation;
