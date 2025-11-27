import React from "react";
import { useMap } from "react-leaflet";

interface NominatimResult {
  display_name: string;
  lat: string;
  lon: string;
}

export const SearchBar: React.FC = () => {
  const [query, setQuery] = React.useState("");
  const [results, setResults] = React.useState<NominatimResult[]>([]);
  const [loading, setLoading] = React.useState(false);
  const map = useMap();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const url = new URL("https://nominatim.openstreetmap.org/search");
      url.searchParams.set("q", query);
      url.searchParams.set("format", "jsonv2");
      url.searchParams.set("limit", "5");

      const res = await fetch(url.toString(), {
        headers: { "Accept-Language": "en" },
      });
      const data: NominatimResult[] = await res.json();
      setResults(data);
    } catch (err) {
      console.error("Geocoding error", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (r: NominatimResult) => {
    const lat = parseFloat(r.lat);
    const lon = parseFloat(r.lon);
    map.setView([lat, lon], 14);
    setResults([]);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-700 rounded-lg shadow-lg">
      <form
        onSubmit={handleSearch}
        className="flex items-center gap-2 px-3 py-2"
      >
        <input
          aria-label="Search location"
          className="flex-1 bg-transparent text-xs outline-none placeholder:text-slate-500"
          placeholder="Search location…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          type="submit"
          className="text-xs px-2 py-1 rounded bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50"
          disabled={loading}
        >
          {loading ? "…" : "Search"}
        </button>
      </form>
      {results.length > 0 && (
        <ul className="max-h-60 overflow-auto text-xs border-t border-slate-700">
          {results.map((r, idx) => (
            <li key={idx}>
              <button
                onClick={() => handleSelect(r)}
                className="w-full text-left px-3 py-2 hover:bg-slate-800"
              >
                {r.display_name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
