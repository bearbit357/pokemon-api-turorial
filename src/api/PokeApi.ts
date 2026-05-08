import type { HomePokeData, Pokemon, PokemonDesc } from "../type/domain";
const BASEURL = "https://pokeapi.co/api/v2";

// fetch data from Pokeapi
export const PokeApi = async (targeturl: string) => {
  const response = await fetch(targeturl);

  if (!response.ok) {
    throw new Error("failed to fetch pokemon data");
  }
  const data: HomePokeData = await response.json();
  return data;
};

export const fetchPokeData = async (targetpokemon: string) => {
  const response = await fetch(`${BASEURL}/pokemon/${targetpokemon}`);

  if (!response.ok) {
    throw new Error("failed to fetch pokemon data");
  }
  const data: Pokemon = await response.json();
  return data;
};

export const fetchPokeDesc = async (targetpokemon: string) => {
  const response = await fetch(`${BASEURL}/pokemon-species/${targetpokemon}`);

  if (!response.ok) {
    throw new Error("failed to fetch pokemon data");
  }
  const data: PokemonDesc = await response.json();
  const desc =
    data.flavor_text_entries
      .find((e) => e.language.name === "en")
      ?.flavor_text.replace(/\f/g, " ")
      .replace(/\n/g, " ") ?? "No description available.";
  return desc;
};
