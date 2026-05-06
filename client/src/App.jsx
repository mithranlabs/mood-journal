import { useEffect, useState } from "react";
import axios from "axios";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import BackgroundBlobs from "./components/BackgroundBlobs";

import Journal from "./pages/Journal";
import History from "./pages/History";
import Stats from "./pages/Stats";

import "./styles/animations.css";

function App() {

  const [entries, setEntries] = useState([]);

  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/moods"
      );

      setEntries(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <BrowserRouter>

      <div className="
        min-h-screen
        bg-[#050816]
        text-white
        relative
        overflow-hidden
        custom-scroll
      ">

        <BackgroundBlobs />

        <div className="flex relative z-10">

          <Sidebar />

          <Routes>

            <Route
              path="/"
              element={
                <Journal
                  entries={entries}
                  setEntries={setEntries}
                />
              }
            />

            <Route
              path="/history"
              element={
                <History
                  entries={entries}
                />
              }
            />

            <Route
              path="/stats"
              element={<Stats />}
            />

          </Routes>

        </div>

      </div>

    </BrowserRouter>
  );
}

export default App;