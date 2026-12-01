import { useState } from "react";
import Square from "../Square/Square.jsx";
import "./Board.css";

// As 8 combinações vencedoras: 3 linhas, 3 colunas e 2 diagonais.
const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function calculateWinner(squares) {
  for (const [a, b, c] of LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { player: squares[a], line: [a, b, c] };
    }
  }
  return null;
}

function Board() {
  // Estado compartilhado da partida fica no Board.
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const result = calculateWinner(squares);
  const isDraw = !result && squares.every((square) => square !== null);

  function handleClick(index) {
    // Jogada inválida: casa ocupada ou partida já encerrada.
    // Retorna antes de alterar o tabuleiro ou trocar o jogador.
    if (squares[index] || result) return;

    // Imutabilidade: cria uma cópia do array em vez de alterar o original.
    const nextSquares = squares.slice();
    nextSquares[index] = xIsNext ? "X" : "O";

    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  function handleNewGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  let status;
  if (result) {
    status = `Vencedor: ${result.player}`;
  } else if (isDraw) {
    status = "Empate";
  } else {
    status = `Próximo jogador: ${xIsNext ? "X" : "O"}`;
  }

  return (
    <section className="board-wrapper">
      <p className="status" role="status" aria-live="polite">
        {status}
      </p>

      <div className="board">
        {squares.map((value, index) => (
          <Square
            key={index}
            value={value}
            highlight={result ? result.line.includes(index) : false}
            onSquareClick={() => handleClick(index)}
          />
        ))}
      </div>

      <button type="button" className="new-game" onClick={handleNewGame}>
        Novo Jogo
      </button>
    </section>
  );
}

export default Board;
