import type { Aoi } from "../types/aoi";

const AOI_KEY = "aoi-map:aois";

export const loadAoIs = (): Aoi[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(AOI_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Aoi[];
  } catch {
    return [];
  }
};

export const saveAoIs = (aois: Aoi[]) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(AOI_KEY, JSON.stringify(aois));
};
