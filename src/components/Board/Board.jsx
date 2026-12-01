
import { useState } from 'react';
import Square from '../Square/Square';
import './Board.css';

function Board() {

  // Guarda o conteúdo das nove casas
  const [squares, setSquares] = useState(
    Array(9).fill(null)
  );

  // X começa jogando
  const [xIsNext, setXIsNext] = useState(true);

  // Verifica se existe vencedor
  const winner = calculateWinner(squares);

  // Verifica se o tabuleiro está cheio
  const isDraw =
    !winner && squares.every(square => square !== null);

  // Função de clique
  function handleClick(index) {

    // Bloqueia jogadas inválidas
    if (squares[index] || winner || isDraw) {
      return;
    }

    // Cria uma cópia do tabuleiro
    const nextSquares = squares.slice();

    // Coloca X ou O
    nextSquares[index] = xIsNext ? 'X' : 'O';

    // Atualiza o estado
    setSquares(nextSquares);

    // Alterna o jogador
    setXIsNext(!xIsNext);
  }

  // Reinicia a partida
  function handleRestart() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  // Define a mensagem
  let status;

  if (winner) {
    status = `Vencedor: ${winner}`;
  } else if (isDraw) {
    status = 'Empate!';
  } else {
    status = `Próximo jogador: ${xIsNext ? 'X' : 'O'}`;
  }

  return (
    <div className="board-container">

      <h2>{status}</h2>

      <div className="board">

        {squares.map((square, index) => (
          <Square
            key={index}
            value={square}
            onSquareClick={() => handleClick(index)}
          />
        ))}

      </div>

      <button
        className="restart-button"
        onClick={handleRestart}
      >
        Novo Jogo
      </button>

    </div>
  );
}

// Verifica as oito possibilidades de vitória
function calculateWinner(squares) {

  const lines = [
    // Linhas
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    // Colunas
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    // Diagonais
    [0, 4, 8],
    [2, 4, 6]
  ];

  for (let i = 0; i < lines.length; i++) {

    const [a, b, c] = lines[i];

    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return squares[a];
    }
  }

  return null;
}

export default Board;
