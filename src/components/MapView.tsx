import React, { useMemo, useRef } from "react";
import {
  FeatureGroup,
  MapContainer,
  TileLayer,
  WMSTileLayer,
  useMap,
} from "react-leaflet";
import { EditControl } from "react-leaflet-draw";
import L from "leaflet";

import { useAoiStore } from "../store/aoiStore";
import { fitAoiBounds } from "../utils/mapBounds";
import { SearchBar } from "./Searchbar";

const NRW_WMS_URL = "https://www.wms.nrw.de/geobasis/wms_nw_dop";

const SelectedAoiFitter: React.FC = () => {
  const map = useMap();
  const { aois, selectedAoiId } = useAoiStore();

  const selected = useMemo(
    () => aois.find((a) => a.id === selectedAoiId),
    [aois, selectedAoiId]
  );

  React.useEffect(() => {
    if (!selected) return;
    const bounds = fitAoiBounds(selected);
    if (bounds) {
      map.fitBounds(bounds, { padding: [40, 40] });
    }
  }, [selected, map]);

  return null;
};

export const MapView: React.FC = () => {
  const featureGroupRef = useRef<L.FeatureGroup>(null);
  const addAoi = useAoiStore((s) => s.addAoi);

  const onCreated = (e: any) => {
    const layer = e.layer;

    let geometry: any;

    if (layer instanceof L.Marker) {
      const { lat, lng } = layer.getLatLng();
      geometry = {
        type: "Point",
        coordinates: [[lng, lat]],
      };
    }

    if (layer instanceof L.Polygon || layer instanceof L.Rectangle) {
      const latLngs = layer.getLatLngs() as L.LatLng[][]; // <-- cast here
      const coords = latLngs[0].map((pt: L.LatLng) => [pt.lng, pt.lat]);

      geometry = {
        type: "Polygon",
        coordinates: [coords],
      };
}

    addAoi({
      id: crypto.randomUUID(),
      name: "New AOI",
      description: "Drawn on map",
      geometry: geometry,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="h-full w-full relative">
      <MapContainer
        center={[51.5, 7.5]}
        zoom={8}
        className="h-full w-full"
        attributionControl={true}
      >
        {/* DRAWING CONTROLS */}
        <FeatureGroup ref={featureGroupRef}>
          <EditControl
            position="topright"
            onCreated={onCreated}
            draw={{
              circle: false,
              circlemarker: false,
            }}
          />
        </FeatureGroup>

        {/* SEARCH BAR (MUST BE INSIDE MAPCONTAINER) */}
        <div className="absolute z-500 top-4 left-1/2 -translate-x-1/2 w-96 max-w-full px-4 pointer-events-auto">
          <SearchBar />
        </div>

        {/* BASE MAP */}
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        {/* NRW WMS IMAGERY */}
        <WMSTileLayer
          url={NRW_WMS_URL}
          layers="nw_dop_rgb"
          format="image/jpeg"
          transparent={false}
          version="1.3.0"
          opacity={0.8}
        />

        <SelectedAoiFitter />
      </MapContainer>
    </div>
  );
};
