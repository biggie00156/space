
import { useState } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";

import creaturesData from "./data/data/creatures.json";
import CreatureCard from "./components/creatureCard";

import "./App.css";

function App() {

  const [search, setSearch] = useState("");

  // Filter creatures based on search
  const filteredCreatures = creaturesData.filter((creature) =>
    creature.name.toLowerCase().includes(search.toLowerCase()) ||
    creature.habitat.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">

      {/* Navigation */}
      <nav className="navbar">
        <div className="logo">
          COSMIC<span>CREATURES</span>
        </div>

        <p>Universe Discovery Portal</p>
      </nav>

      {/* Hero Section */}
      <section className="hero">

        <span className="hero-label">
          GALACTIC DATABASE
        </span>

        <h1>
          Explore the World of
          <span> Cosmic Creatures</span>
        </h1>

        <p>
          Discover mysterious creatures, explore their habitats
          and learn about their threat levels across the universe.
        </p>

      </section>

      {/* Search Section */}
      <section className="explorer">

        <div className="section-heading">
          <div>
            <h2>Creature Explorer</h2>
            <p>Explore the creatures in our cosmic database.</p>
          </div>

          <span className="count">
            {filteredCreatures.length} Creatures Found
          </span>
        </div>

        <input
          type="text"
          placeholder="Search creatures or habitats..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        {/* Creature Cards */}
        <div className="creature-container">

          {filteredCreatures.length > 0 ? (

            filteredCreatures.map((creature) => (

              <CreatureCard
                key={creature.id}
                creature={creature}
              />

            ))

          ) : (

            <div className="no-results">
              <h3>No creatures found</h3>
              <p>Try searching for another creature.</p>
            </div>

          )}

        </div>

      </section>

      {/* Footer */}
      <footer>
        <p>
          © 2026 Cosmic Creatures Explorer.
          All rights reserved.
        </p>
      </footer>

      <SpeedInsights />
    </div>
  );
}

export default App;
