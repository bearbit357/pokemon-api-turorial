import { useParams } from "react-router";
import { fetchPokeData, fetchPokeDesc } from "../api/PokeApi";
import { useEffect, useState } from "react";
import type { Pokemon } from "../type/domain";

export const PokemonDetail = () => {
  const [pokemon, setPokemon] = useState<Pokemon>();
  const [pokemonDesc, setPokemonDesc] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const { id } = useParams();
  const fetchPokemon = async () => {
    try {
      const response = await fetchPokeData(id!);
      const descRes = await fetchPokeDesc(id!);
      setIsLoading(true);
      setPokemonDesc(descRes);
      setPokemon(response);
    } catch (err) {
      console.error("failed fetching data", err);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchPokemon();
  }, [id]);
  if (!pokemon) {
    return (
      <div>
        <div>
          <p>Pokemon not found</p>
          <button>Go back</button>
        </div>
      </div>
    );
  }
  return (
    <div>
      <div>
        <div>
          <img src={pokemon.sprites.front_default} alt={pokemon.name} />
        </div>
        <h3>{pokemon.id}</h3>
        <h2>{pokemon.name}</h2>

        {pokemon.types.map((item, idx) => (
          <p key={idx}>{item.type.name}</p>
        ))}
        <p>{pokemonDesc}</p>
      </div>
    </div>
  );
};
