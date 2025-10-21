import { useEffect, useState } from "react";
import { clsx } from "clsx";

export default function Question({
  questionQuizz,
  handleScore,
  index,
  gameEnded,
}) {
  const [answers, setAnswers] = useState(questionQuizz.availableAnswers);

  useEffect(() => {
    setAnswers(questionQuizz.availableAnswers);
  }, [questionQuizz]);

  function holdAnswer(id) {
    setAnswers((oldSelectedAnswers) =>
      oldSelectedAnswers.map((element) => {
        if (element.id === id) {
          const isCorrect = element.value === questionQuizz.correctAnswer;
          handleScore(index, isCorrect);
          return { ...element, isHeld: true };
        } else {
          return { ...element, isHeld: false };
        }
      })
    );
  }

  const answerElements = answers.map((answer) => {
    const styles = clsx("answer", {
      selected: !gameEnded && answer.isHeld,
      ended:
        gameEnded &&
        !answer.isHeld &&
        answer.value !== questionQuizz.correctAnswer,
      right:
        gameEnded &&
        answer.isHeld &&
        answer.value === questionQuizz.correctAnswer,
      wrong:
        gameEnded &&
        answer.isHeld &&
        answer.value !== questionQuizz.correctAnswer,
      corrected:
        gameEnded &&
        !answer.isHeld &&
        answer.value === questionQuizz.correctAnswer,
    });

    return (
      <button
        className={styles}
        onClick={() => {
          holdAnswer(answer.id);
        }}
        key={answer.id}
        disabled={gameEnded}
      >
        {answer.value}
      </button>
    );
  });

  return (
    <section className="question-container">
      <h4 className="question">{questionQuizz.question}</h4>
      <div className="answers-list">{answerElements}</div>
    </section>
  );
}
