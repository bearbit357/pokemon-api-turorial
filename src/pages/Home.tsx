import { useEffect, useState } from "react";
import type { CorePokeData, FormattedData, HomePokeData } from "../type/domein";
import { PokeApi } from "../api/PokeApi";
import { PokemonCard } from "../components/PokemonCard";

const BASEURL = "https://pokeapi.co/api/v2";

export const Home = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [formattedData, setFormattedData] = useState<FormattedData[]>();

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

  useEffect(() => {
    fetchPokeData();
  }, []);

  return (
    <main>
      <div>
        <div className="px-[max(4vw,8px)]">
          {isLoading ? (
            <div>
              <div />
              <p>Loading Pokemon Data...</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 items-center justify-center gap-5 lg:grid-cols-3">
              {formattedData?.map((item, key) => (
                <div key={key}>
                  <PokemonCard data={item} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};
