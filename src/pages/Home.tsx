import { useEffect, useState } from "react";
import type { FormattedData, HomePokeData } from "../type/domain";
import { PokeApi } from "../api/PokeApi";
import { PokemonCard } from "../components/PokemonCard";

const BASEURL = "https://pokeapi.co/api/v2";

export const Home = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [formattedData, setFormattedData] = useState<FormattedData[]>([]);
  const [filteredData, setFilteredData] = useState<FormattedData[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");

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
      data.name.toLowerCase().includes(searchQuery.toLowerCase());
    });
    setFilteredData(filtered);
  };

  useEffect(() => {
    fetchPokeData();
  }, []);

  useEffect(() => {
    filterAndSort();
  }, [searchQuery, formattedData]);

  return (
    <>
      <header>
        <div className="flex items-baseline justify-between px-24 py-10 bg-header-background/80">
          <h1 className="text-5xl font-extrabold tracking-tight">
            POKEMON API APP
          </h1>
          <div className="bg-accent py-4 px-6 rounded-full">
            <input
              className="outline-none"
              type="text"
              placeholder="Search Pokemons..."
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </header>
      <main>
        <div className="px-[max(4vw,8px)] my-8">
          {isLoading ? (
            <div>
              <div />
              <p>Loading Pokemon Data...</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 items-center justify-center gap-5 lg:grid-cols-3">
              {filteredData.map((item, key) => (
                <div key={key}>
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
