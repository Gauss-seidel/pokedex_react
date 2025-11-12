import { useEffect, useState } from "react";
import PokemonCard from "./PokemonCard";

interface Pokemon {
  name: string;
  url: string;
}

interface PokemonListProps {
  onSelectPokemon?: (url: string) => void;
}

const PokemonList = ({ onSelectPokemon }: PokemonListProps) => {
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [nextPage, setNextPage] = useState<string | null>(null);
  const [prevPage, setPrevPage] = useState<string | null>(null);
  const [currentUrl, setCurrentUrl] = useState("https://pokeapi.co/api/v2/pokemon?limit=12");

  useEffect(() => {
    fetch(currentUrl)
      .then((res) => res.json())
      .then((data) => {
        setPokemonList(data.results);
        setNextPage(data.next);
        setPrevPage(data.previous);
      });
  }, [currentUrl]);

  return (
    <div className="pokemon-list-container">
      <div className="pokemon-grid">
        {pokemonList.map((p, index) => (
          <PokemonCard key={index} name={p.name} url={p.url} onSelect={onSelectPokemon || (() => {})} />
        ))}
      </div>
      <div><br></br></div>    
      <div className="pagination">
        {prevPage && <button onClick={() => setCurrentUrl(prevPage)}><span>Anterior</span> </button>}
        {nextPage && <button onClick={() => setCurrentUrl(nextPage)}><span>Siguiente</span></button>}
      </div>
    </div>
  );
};

export default PokemonList;
