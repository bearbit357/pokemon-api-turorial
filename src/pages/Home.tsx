import { useEffect, useState } from "react";
import type { FormattedData, HomePokeData } from "../type/domain";
import { PokeApi } from "../api/PokeApi";
import { PokemonCard } from "../components/PokemonCard";
import { Search } from "lucide-react";

const BASEURL = "https://pokeapi.co/api/v2";

export const Home = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [formattedData, setFormattedData] = useState<FormattedData[]>([]);
  const [filteredData, setFilteredData] = useState<FormattedData[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("No");

  const fetchPokeData = async () => {
    try {
      setIsLoading(true);
      const response: HomePokeData = await PokeApi(
        `${BASEURL}/pokemon?limit=150`,
      );
      const data = response.results.map((item, key) => ({
        id: Number(key) + 1,
        name: item.name,
        url: item.url,
      }));
      setFormattedData(data);
    } catch (err) {
      console.error("Error fetching pokemon", err);
    } finally {
      setIsLoading(false);
    }
  };

  const filterAndSort = () => {
    let filtered = formattedData.filter((data) => {
      return data.name.toLowerCase().includes(searchQuery.toLowerCase());
    });
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "No":
          return a.id - b.id;
        case "Alphabet":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });
    setFilteredData(filtered);
  };

  useEffect(() => {
    fetchPokeData();
  }, []);

  useEffect(() => {
    filterAndSort();
  }, [searchQuery, formattedData, sortBy]);

  return (
    <>
      <header className="sticky top-0 z-50">
        <div className="flex flex-col md:flex-row items-baseline justify-between px-12 py-5 space-y-2 md:px-24 md:py-10 bg-header-background">
          <h1 className="text-5xl font-extrabold tracking-tight">
            POKEMON API APP
          </h1>
          <div className="bg-card-background py-4 px-6 rounded-full flex gap-4">
            <Search />
            <input
              className="outline-none tracking-tight text-foreground font-extrabold"
              type="text"
              placeholder="Search Pokemons..."
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </header>
      <main className="flex flex-col ">
        <div className="mx-[max(4vw,8px)] mt-8">
          <label className="text-2xl">Sort by:</label>{" "}
          <select
            className="py-2 px-3 bg-card-background rounded-md border border-foreground text-xl"
            onChange={(e) => {
              setSortBy(e.target.value);
            }}
          >
            <option
              className="bg-card-background hover:bg-card-background/80 rounded-md border text-lg"
              value="No"
            >
              No
            </option>
            <option
              className="bg-card-background hover:bg-card-background/80 rounded-md border text-lg"
              value="Alphabet"
            >
              Alphabet
            </option>
          </select>
        </div>
        <div className="mx-[max(4vw,8px)] my-8">
          {isLoading ? (
            <div>
              <div />
              <p>Loading Pokemon Data...</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 items-center justify-center gap-5 lg:grid-cols-3">
              {filteredData.map((item) => (
                <div key={item.id}>
                  <PokemonCard data={item} />
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
};
