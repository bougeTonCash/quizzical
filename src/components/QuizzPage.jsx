import { useEffect, useState } from "react";
import { decode } from "html-entities";
// import { he } from "he";
import { nanoid } from "nanoid";
import Question from "./Question";
import Confetti from "react-confetti";
import useWindowSize from "react-use/lib/useWindowSize";

async function fetchQuizzData(retries = 3, delay = 1000) {
  try {
    const res = await fetch(
      "https://opentdb.com/api.php?amount=5&category=9&type=multiple"
    );
    const data = await res.json();
    const dataResults = data.results;
    const desiredData = dataResults.map((el, index) => {
      let randomIndex = Math.ceil(
        Math.random() * (dataResults[index].incorrect_answers.length + 1)
      );
      const decodedQuestion = decode(el.question);
      return {
        question: decodedQuestion,
        correctAnswer: el.correct_answer,
        availableAnswers: [
          ...el.incorrect_answers.slice(0, randomIndex),
          el.correct_answer,
          ...el.incorrect_answers.slice(randomIndex),
        ],
      };
    });
    const quizzdata = desiredData.map((el) => {
      return {
        ...el,
        availableAnswers: el.availableAnswers.map((ans) => {
          return { value: ans, isHeld: false, id: nanoid() };
        }),
      };
    });
    return quizzdata;
  } catch (error) {
    console.error("Error fetching quiz data:", error);

    if (retries > 0) {
      console.log(`Retrying in ${delay}ms... ${retries} attempts left`);
      await new Promise((resolve) => setTimeout(resolve, delay));
      return fetchQuizzData(retries - 1, delay * 2);
    }

    return null;
  }
}

export default function QuizzPage() {
  const [gameQuizz, setGameQuizz] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [score, setScore] = useState([false, false, false, false, false]);
  const [gameEnded, setGameEnded] = useState(false);
  const [quizzKey, setQuizzKey] = useState(0);
  const [perfectScore, setPerfectScore] = useState(false);

  const { width, height } = useWindowSize();

  useEffect(() => {
    loadQuizz();
  }, []);

  async function loadQuizz() {
    setLoadError(false);
    const quizz = await fetchQuizzData();
    if (quizz) {
      setGameQuizz(quizz);
    } else {
      console.log("Failed to load quiz");
      setLoadError(true);
    }
  }

  if (loadError) {
    return (
      <div>
        <p className="error">Failed to load quiz. Please try again.</p>
        <button className="retry" onClick={loadQuizz}>
          Retry
        </button>
      </div>
    );
  }

  if (!gameQuizz) return <div className="error">Loading...</div>;

  function handleScore(index, answer) {
    setScore((prevScore) => {
      const newScore = [...prevScore];
      newScore[index] = answer;
      return newScore;
    });
  }

  function checkAnswers() {
    setGameEnded(true);
    // const perfect =
    if (score.every((value) => value === true)) {
      setPerfectScore(true);
    }
  }

  function scoreResult() {
    return score.filter((score) => score === true).length;
  }

  async function playAgain() {
    const newQuizz = await fetchQuizzData();
    setGameQuizz(newQuizz);
    setScore([false, false, false, false, false]);
    setGameEnded(false);
    setQuizzKey((prev) => prev + 1);
    setPerfectScore(false);
  }

  const questionElements = gameQuizz.map((el, index) => {
    return (
      <Question
        questionQuizz={el}
        handleScore={handleScore}
        index={index}
        gameEnded={gameEnded}
      />
    );
  });

  return (
    <>
      {perfectScore && (
        <Confetti
          width={width}
          height={height}
          recycle={false}
          numberOfPieces={1000}
        />
      )}
      <main className="quizz-text" key={quizzKey}>
        <section className="question-list">{questionElements}</section>

        {!gameEnded && (
          <button className="check-answers" onClick={checkAnswers}>
            Check answers
          </button>
        )}
        {gameEnded && (
          <div className="result">
            <h5>You scored {scoreResult()}/5 correct answers</h5>
            <button className="play-again" onClick={playAgain}>
              Play again
            </button>
          </div>
        )}
      </main>
    </>
  );
}
