import { useState } from 'react';
import PokemonList from './components/PokemonLits';
import PokemonDetail from './components/PokemonDetail';
import './App.css';

function App() {
  const [selectedPokemonUrl, setSelectedPokemonUrl] = useState<string | null>(null);

  return (
    <div className="pokedex-wrapper">
    <div className="pokedex-container">
      {!selectedPokemonUrl ? (
        <PokemonList onSelectPokemon={setSelectedPokemonUrl} />
      ) : (
        <PokemonDetail url={selectedPokemonUrl} onBack={() => setSelectedPokemonUrl(null)} />
      )}
    </div>
    </div>
  );
}

export default App;
