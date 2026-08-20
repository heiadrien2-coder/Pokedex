import { useState } from "react";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setPokemon(null);

    try {
      const response = await fetch(
  `https://pokeapi.co/api/v2/pokemon/${query.toLowerCase().trim()}`
);

      if (!response.ok) {
        throw new Error("Pokémon introuvable");
      }

      const data = await response.json();
      setPokemon(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="app">
      <h1>Pokédex</h1>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Nom ou numéro (ex: pikachu, 25)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={handleSearch}>Rechercher</button>
      </div>

      {loading && <p>Chargement...</p>}
      {error && <p className="error">{error}</p>}

      {pokemon && (
        <div className="pokemon-card">
          <h2>
            {pokemon.name} (#{pokemon.id})
          </h2>
          <img src={pokemon.sprites.front_default} alt={pokemon.name} />
          <p>
            <strong>Taille :</strong> {pokemon.height / 10} m
          </p>
          <p>
            <strong>Poids :</strong> {pokemon.weight / 10} kg
          </p>
          <p>
            <strong>Type(s) :</strong>{" "}
            {pokemon.types.map((t) => t.type.name).join(", ")}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;