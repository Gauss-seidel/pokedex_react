import { useEffect, useState } from "react";

interface PokemonCardProps {
  name: string;
  url: string;
  onSelect: (url: string) => void;
}

const PokemonCard = ({ name, url, onSelect }: PokemonCardProps) => {
  const [sprite, setSprite] = useState<string>("");

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => setSprite(data.sprites.front_default));
  }, [url]);

  return (
    <div className="pokemon-card" onClick={() => onSelect(url)}>
      <img src={sprite} alt={name} />
      <p>{name.charAt(0).toUpperCase() + name.slice(1)}</p>
    </div>
  );
};

export default PokemonCard;
