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
