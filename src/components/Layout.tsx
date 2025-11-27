import React from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { MapView } from "./MapView";

export const Layout: React.FC = () => {
  return (
    <div className="flex flex-col h-full">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <div className="flex-1 relative">
          <MapView />
        </div>
      </div>
    </div>
  );
};
