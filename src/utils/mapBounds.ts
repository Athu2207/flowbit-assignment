import type { LatLngBoundsExpression } from "leaflet";
import type { Aoi } from "../types/aoi";

export const fitAoiBounds = (aoi: Aoi): LatLngBoundsExpression | null => {
  const { geometry } = aoi;

  if (geometry.type === "Polygon") {
    const rings = geometry.coordinates as number[][][];
    const firstRing = rings[0] ?? [];
    if (!firstRing.length) return null;

    const lats = firstRing.map((c) => c[1]);
    const lngs = firstRing.map((c) => c[0]);

    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);

    return [
      [minLat, minLng],
      [maxLat, maxLng],
    ];
  }

  if (geometry.type === "Point") {
    const coords = geometry.coordinates as number[][];
    const [lng, lat] = coords[0];
    const delta = 0.01;
    return [
      [lat - delta, lng - delta],
      [lat + delta, lng + delta],
    ];
  }

  return null;
};
