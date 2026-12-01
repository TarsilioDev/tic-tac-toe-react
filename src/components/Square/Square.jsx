import "./Square.css";

// Square é apenas visual: recebe o valor a exibir e a função de clique por props.
function Square({ value, onSquareClick, highlight }) {
  const classes = ["square"];
  if (value) classes.push(`square-${value.toLowerCase()}`);
  if (highlight) classes.push("square-win");

  return (
    <button
      type="button"
      className={classes.join(" ")}
      onClick={onSquareClick}
      aria-label={value ? `Casa com ${value}` : "Casa vazia"}
    >
      {value}
    </button>
  );
}

export default Square;
