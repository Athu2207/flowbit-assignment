import { create } from "zustand";
import type { Aoi } from "../types/aoi";
import { loadAoIs, saveAoIs } from "../utils/storage";

interface AoiState {
  aois: Aoi[];
  selectedAoiId: string | null;
  addAoi: (aoi: Aoi) => void;
  selectAoi: (id: string | null) => void;
  setAois: (aois: Aoi[]) => void;
}

export const useAoiStore = create<AoiState>((set, get) => ({
  aois: loadAoIs(),
  selectedAoiId: null,

  addAoi: (aoi) => {
    const next = [...get().aois, aoi];
    saveAoIs(next);
    set({ aois: next, selectedAoiId: aoi.id });
  },

  selectAoi: (id) => set({ selectedAoiId: id }),

  setAois: (aois) => {
    saveAoIs(aois);
    set({ aois });
  },
}));
