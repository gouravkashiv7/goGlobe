import { useNavigate } from "react-router-dom";
import styles from "./Map.module.css";
import {
  MapContainer,
  Marker,
  TileLayer,
  Popup,
  useMap,
  useMapEvents,
} from "react-leaflet";
import { useEffect, useState } from "react";
import { useCities } from "../contexts/CitiesContext";
import useGeoLocation from "../hooks/useGeoLocation";
import Button from "./Button";
import { useUrlPositions } from "../hooks/useUrlPositions";

function Map() {
  const { cities } = useCities();
  const [mapPosition, setMapPosition] = useState([40, 0]);
  const [mapZoom, setMapZoom] = useState(7);
  const [mapLat, mapLng, urlZoom] = useUrlPositions();

  const {
    isLoading: isGeoLoading,
    position: geoPosition,
    getPosition: getGeoPosition,
  } = useGeoLocation();

  useEffect(
    function () {
      if (mapLat && mapLng) setMapPosition([mapLat, mapLng]);
      if (urlZoom) setMapZoom(urlZoom);
    },
    [mapLat, mapLng, urlZoom]
  );
  useEffect(
    function () {
      if (geoPosition) {
        setMapPosition([geoPosition.lat, geoPosition.lng]);
        setMapZoom(14);
      }
    },
    [geoPosition]
  );
  return (
    <div className={styles.mapContainer}>
      {!geoPosition && (
        <Button type="position" onClick={getGeoPosition}>
          {isGeoLoading ? "Loading..." : "Use Your Position!"}
        </Button>
      )}
      <MapContainer
        center={mapPosition}
        scrollWheelZoom={true}
        className={styles.map}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
        />
        {cities.map((city) => (
          <Marker
            position={[city.position.lat, city.position.lng]}
            key={city.id}
          >
            <Popup>
              <span>{city.emoji} </span> <span> {city.cityName}</span>
            </Popup>
          </Marker>
        ))}
        <ChangeCenter position={mapPosition} zoom={mapZoom} />
        <DetectClick />
      </MapContainer>
    </div>
  );
}

function ChangeCenter({ position, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(position, zoom);
  }, [position, zoom, map]);

  return null;
}

function DetectClick() {
  const navigate = useNavigate();
  const map = useMap();
  useMapEvents({
    click: (e) => {
      // 3B: Get current zoom level
      const currentZoom = map.getZoom();

      // ✅ CHANGE 3C: Navigate with the new 'zoom' parameter
      navigate(
        `form?lat=${e.latlng.lat}&lng=${e.latlng.lng}&zoom=${currentZoom}`
      );
    },
  });
  return null;
}

export default Map;
