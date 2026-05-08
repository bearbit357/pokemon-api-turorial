import { Link } from "react-router";
import type { FormattedData } from "../type/domain";

export const PokemonCard = ({ data }: { data: FormattedData }) => {
  return (
    <Link to={`/details/${data.id}`}>
      <div className="font-bold text-lg text-center py-2 px-4 bg-card-background rounded-md border hover:scale-103 hover:bg-card-background/50 active:scale-97">
        <p>No.{data.id}</p>
        <h2 className="text-2xl">{data.name}</h2>
      </div>
    </Link>
  );
};
