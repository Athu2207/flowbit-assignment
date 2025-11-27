export type GeometryType = "Point" | "Polygon";

export interface AoiGeometry {
  type: GeometryType;
  // [lng, lat] pairs
  coordinates: number[][] | number[][][];
}

export interface Aoi {
  id: string;
  name: string;
  description?: string;
  geometry: AoiGeometry;
  createdAt: string;
  updatedAt: string;
}
