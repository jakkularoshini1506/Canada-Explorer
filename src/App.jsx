
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Explore from "./pages/Explore";
import DestinationDetails from "./pages/DestinationDetails";
import Favorites from "./pages/Favorites";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Explore />} />

        <Route
          path="/destination/:id"
          element={<DestinationDetails />}
        />

        <Route
          path="/favorites"
          element={<Favorites />}
        />
      </Routes>
    </>
  );
}

export default App;
