import type { HomePokeData } from "../type/domain";

// fetch data from Pokeapi
export const PokeApi = async (targeturl: string) => {
  const response = await fetch(targeturl);

  if (!response.ok) {
    throw new Error("failed to fetch pokemon data");
  }
  const data: HomePokeData = await response.json();
  return data;
};
