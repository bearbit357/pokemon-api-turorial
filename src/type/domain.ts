interface PokeType {
  type: { name: string };
}
export interface CorePokeData {
  name: string;
  url: string;
}

export interface HomePokeData {
  next: string | null;
  previous: string | null;
  results: CorePokeData[];
}
export type FormattedData = {
  id: number;
  name: string;
  url: string;
};
export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string;
  };
  types: PokeType[];
}

export interface PokemonDesc {
  flavor_text_entries: {
    flavor_text: string;
    language: { name: string };
  }[];
}
