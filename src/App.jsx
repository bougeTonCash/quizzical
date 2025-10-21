import { useState } from "react";
import "./App.css";
import StartPage from "./components/StartPage";
import QuizzPage from "./components/QuizzPage";

function App() {
  const [page, setPage] = useState(<StartPage startGame={startGame} />);

  function startGame() {
    setPage(<QuizzPage />);
  }

  return (
    <main>
      {page}
      <img
        className="lemon-blob"
        src="./public/lemon-blob.png"
        alt="Shape of a blob colored lemon"
      ></img>
      <img
        className="baby-blob"
        src="./public/baby-blob.png"
        alt="Shape of a blob with color baby"
      ></img>
    </main>
  );
}

export default App;
