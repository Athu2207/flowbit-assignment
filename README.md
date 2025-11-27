🌍 AOI Creation Tool – Satellite Imagery Viewer

A single-page application for drawing and managing Areas of Interest (AOIs) on top of NRW WMS aerial imagery.

🚀 Tech Stack

React + TypeScript + Vite

Tailwind CSS (UI styling)

React-Leaflet (Map rendering)

Leaflet-Draw + react-leaflet-draw (Drawing tools)

Zustand (Client-side state management)

Playwright (E2E testing)

NRW WMS Service:
https://www.wms.nrw.de/geobasis/wms_nw_dop

📦 Features
🗺 Map & Imagery

Displays NRW DOP WMS high-resolution orthophotos

Base layer from OpenStreetMap

Smooth zoom/pan interactions

✏️ AOI Creation / Editing

Draw polygons, rectangles, lines, markers

Edit or delete AOIs using the Leaflet-Draw toolbar

AOIs automatically converted into a GeoJSON-like structure

Sidebar displays all AOIs with timestamps

🔍 Search

Search bar overlay (inside map context)

Geocoding support (Nominatim-ready)

💾 Persistence

AOIs stored in Zustand

Synced to localStorage for persistence across reloads

🧭 Utility

Selecting an AOI automatically performs fitBounds()

Clean UI matching given design structure


🗄 Data Model (ER Diagram) (run in mermaid.io)
erDiagram
    AOI {
      string id
      string name
      string description
      json geometry
      string createdAt
      string updatedAt
    }
    
    GEOMETRY {
      string type
      json coordinates
    }

    AOI ||--|{ GEOMETRY : contains

🧱 Project Structure
src/
 ├─ components/
 │   ├─ Layout.tsx
 │   ├─ Header.tsx
 │   ├─ Sidebar.tsx
 │   ├─ MapView.tsx
 │   └─ SearchBar.tsx
 │
 ├─ store/
 │   └─ aoiStore.ts
 │
 ├─ utils/
 │   ├─ mapBounds.ts
 │   └─ storage.ts
 │
 ├─ types/
 │   └─ aoi.ts
 │
 └─ main.tsx

 Geometry Format:

{
  "type": "Polygon",
  "coordinates": [
    [
      [lng, lat],
      [lng, lat],
      ...
    ]
  ]
}

📡 API Documentation (WMS Layer)

Endpoint:
https://www.wms.nrw.de/geobasis/wms_nw_dop

Layer Used:
nw_dop_rgb

Format:
image/jpeg

Example Tile Request:

?service=WMS
&request=GetMap
&layers=nw_dop_rgb
&styles=
&format=image/jpeg
&version=1.3.0
&transparent=false
&height=256
&width=256
&crs=EPSG:3857
&bbox=<dynamic>

🧪 Testing (Playwright)
Included Tests

Smoke Test: Application loads, header visible, map initialized.

AOI Sidebar Test: AOIs from localStorage appear correctly.

SearchBar Test: Input accepts text and is interactive.

Testing Strategy

Focus on core flows instead of high quantity.

Avoid brittle map interactions unless mocking events.

With more time, would test:

Polygon drawing simulation

AOI editing

WMS tile loading mocks

Visual regression testing

🔍 Map Library Choice — Why Leaflet?
✔ Advantages

Native WMS support (critical for this assignment)

Lightweight and highly stable

Huge plugin ecosystem (Leaflet-Draw)

Works well with Vite + React via React-Leaflet

Excellent performance for raster imagery (WMS tiles)

❌ Alternatives Rejected

MapLibre — best for vector tiles, WMS requires workarounds

OpenLayers — powerful but heavy & complex

react-map-gl / Mapbox — not suitable for WMS imagery

Conclusion:
Leaflet was the most practical & stable choice for WMS + drawing tools.

⚡ Performance Considerations (Scaling to 1000+ AOIs)

Future scaling strategies:

Rendering Optimizations

Switch polygon renderer to Leaflet.Canvas for speed

Apply viewport culling for large datasets

Use clustering for large sets of markers

Lazy load AOI layers

Data Optimizations

Spatial indexing via R-tree (client or backend)

Convert AOIs into VectorTiles for huge datasets

⚖️ Tradeoffs Made

Leaflet-Draw chosen over Geoman due to Windows/Vite compatibility issues

Client-side persistence only (localStorage) — assignment allowed it

Limited styling/customization to prioritize core functionality

Search uses simple local logic; backend geocoding intentionally omitted

🏭 Production Readiness

To prepare this for real-world deployment:

Features

Backend API (Node + PostGIS)

Auth + RBAC

Validation + version history

Robust AOI editing with snapping

Engineering

CI/CD (GitHub Actions + Playwright)

ESLint + Prettier enforced

Sentry for error tracking

Bundle optimization via code splitting

▶️ Running the Project
Install
npm install

Start Development Server
npm run dev

Run Playwright Tests
npx playwright install
npm run test:e2e


