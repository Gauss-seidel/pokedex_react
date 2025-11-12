import { useEffect, useState } from "react";

interface PokemonDetailProps {
  url: string;
  onBack: () => void;
}

interface PokemonData {
  name: string;
  height: number;
  weight: number;
  sprites: { [key: string]: string | null };
  types: { type: { name: string } }[];
  abilities: { ability: { name: string } }[];
}

const PokemonDetail = ({ url, onBack }: PokemonDetailProps) => {
  const [data, setData] = useState<PokemonData | null>(null);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then(setData);
  }, [url]);

  if (!data) return <p>Cargando...</p>;

  return (
    <div className="pokemon-detail">
      <button onClick={onBack}>⬅ Volver</button>
      <h2>{data.name.charAt(0).toUpperCase() + data.name.slice(1)}</h2>

      <div className="sprites">
        {Object.values(data.sprites)
          .filter((s): s is string => typeof s === "string")
          .map((sprite, i) => (
            <img key={i} src={sprite} alt={data.name} />
          ))}
      </div>

      <ul>
        <li><strong>Altura:</strong> {data.height}</li>
        <li><strong>Peso:</strong> {data.weight}</li>
        <li><strong>Tipo:</strong> {data.types.map((t) => t.type.name).join(", ")}</li>
        <li><strong>Habilidades:</strong> {data.abilities.map((a) => a.ability.name).join(", ")}</li>
      </ul>
    </div>
  );
};

export default PokemonDetail;
