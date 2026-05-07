export const Header = () => {
  return (
    <header>
      <div className="flex items-baseline justify-between px-24 py-12 bg-header-background">
        <h1 className="text-5xl">POKEMON API APP</h1>
        <div className="bg-accent py-4 px-6 rounded-full">
          <input
            className="outline-none"
            type="text"
            placeholder="Pokemon's name, id..."
          />
        </div>
      </div>
    </header>
  );
};
