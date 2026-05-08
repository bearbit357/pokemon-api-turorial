import { useNavigate, useParams } from "react-router";
import { fetchPokeData, fetchPokeDesc } from "../api/PokeApi";
import { useEffect, useState } from "react";
import type { Pokemon } from "../type/domain";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const PokemonDetail = () => {
  const [pokemon, setPokemon] = useState<Pokemon>();
  const [pokemonDesc, setPokemonDesc] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const fetchPokemon = async () => {
    try {
      setIsLoading(true);
      const response = await fetchPokeData(id!);
      const descRes = await fetchPokeDesc(id!);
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
      <div className="w-[90vw] max-w-150 mt-20 mx-auto">
        <div className="flex flex-col items-center justify-center">
          <p className="text-4xl">Pokemon not found</p>
          <div className="mt-12">
            <button
              className="flex  items-center justify-center border border-foreground rounded-md py-1.5 px-4 ml-4 text-md active:scale-97 hover:scale-105 hover:text-foreground/80 trackng-tight"
              onClick={() => {
                navigate("/");
              }}
            >
              Back to list
            </button>
          </div>
        </div>
      </div>
    );
  }
  if (isLoading) {
    return <div>Loading...</div>;
  }
  return (
    <div className="w-[90vw] max-w-150  mx-auto mt-20">
      <div>
        <button
          className="flex  items-center justify-center border border-foreground rounded-md py-1.5 px-4 ml-4 text-md active:scale-97 hover:scale-105 hover:text-foreground/80 trackng-tight"
          onClick={() => {
            navigate("/");
          }}
        >
          Back to list
        </button>
      </div>
      <div className=" mt-8">
        <div className="rounded-md border border-foreground px-6 py-4">
          <div className="flex items-center justify-center gap-5">
            <div className="flex flex-col space-y-2 flex-1">
              <h3 className="text-md">{`No.${pokemon.id}`}</h3>
              <h2 className="text-4xl">{pokemon.name}</h2>
              <div className="flex gap-2">
                {pokemon.types.map((item, idx) => (
                  <div
                    key={idx}
                    className={`rounded-sm px-3 py-px bg-${item.type.name}`}
                  >
                    <p className="text-sm">{item.type.name}</p>
                  </div>
                ))}
              </div>
              <div className="min-h-37.5 md:min-h-25">
                <p>{pokemonDesc}</p>
              </div>
            </div>

            <div className="flex-1 max-w-45 max-h-45 rounded-md border border-foreground bg-header-background">
              <img
                className="w-full h-full object-cover"
                src={pokemon.sprites.front_default}
                alt={pokemon.name}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-between mt-8 mx-8">
        <div className={`${Number(id) - 1 >= 1 ? "" : "invisible"}`}>
          <button
            className="flex  items-center justify-center border border-foreground rounded-md py-1.5 pr-4 pl-2 text-lg hover:scale-105 hover:text-foreground/80 active:scale-97"
            onClick={() => {
              navigate(`/details/${Number(id) - 1}`);
            }}
          >
            <ChevronLeft />
            Prev
          </button>
        </div>

        <div className={`${Number(id) + 1 <= 150 ? "" : "invisible"}`}>
          <button
            className="flex  items-center justify-center border border-foreground rounded-md py-1.5 pl-4 pr-2 text-lg hover:scale-105 hover:text-foreground/80 active:scale-97"
            onClick={() => {
              navigate(`/details/${Number(id) + 1}`);
            }}
          >
            <span>Next</span>
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
};
