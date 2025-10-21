export default function StartPage(props) {
  return (
    <>
      <h1>Quizzical</h1>
      <h4>How much brainzies you got?</h4>
      <button className="start-btn" onClick={props.startGame}>
        Start quiz
      </button>
    </>
  );
}
