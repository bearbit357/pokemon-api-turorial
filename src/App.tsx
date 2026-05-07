import { BrowserRouter, Routes, Route } from "react-router";
import { Home } from "./pages/Home";
import { PokemonDetail } from "./pages/PokemonDetail";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details/:id" element={<PokemonDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
