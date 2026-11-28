import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Player from "./pages/Player";
import TvShow from "./pages/TvShow";
import Netflix from "./pages/Netflix";
import MoviePage from "./pages/MoviePage";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route exact path="/player" element={<Player />}></Route>
        <Route exact path="/tv" element={<TvShow />}></Route>
        <Route exact path="/" element={<Netflix />}></Route>
        <Route exact path="/movie" element={<MoviePage />}></Route>
        <Route path="*" element={<Navigate to="/" replace />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
