import { useState } from "react";

import "./App.css";
import DestinationCard from "./DestinationCard";
import destinations from "./data";

function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-5xl font-bold text-center text-sky-700 mb-3">
          Popular Travel Destinations
        </h1>

        <p className="text-center text-gray-600 mb-10">
          Find your next dream vacation.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <DestinationCard key={destination.id} {...destination} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
