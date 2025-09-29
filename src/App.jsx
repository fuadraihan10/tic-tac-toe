import { useState } from "react";

function Square({ value, handleClick }) {

  return (
    <button onClick={handleClick} className="bg-white border border-gray-400
    h-20 w-20 m-1 leading-9 text-lg">{value}</button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  const winner = logic(squares);


  const handleSquareClick = (index) => {
    if(squares[index] || winner) return;

    const newSquares = squares.slice();
    newSquares[index] = xIsNext ? 'X' : 'O';
    onPlay(newSquares);
  }
  return (
    <>
        <div>
          {
            winner ? <h2 className="text-2xl mt-4">Winner is {winner}</h2> : <h2 className="text-2xl mt-4">Next Player is {xIsNext ? 'X' : 'O'}</h2>
          }
        </div>
      <div className="flex">
          <Square value={squares[0]} handleClick={() => handleSquareClick(0)} />
          <Square value={squares[1]} handleClick={() => handleSquareClick(1)} />
          <Square value={squares[2]} handleClick={() => handleSquareClick(2)} />
      </div>

      <div className="flex">
          <Square value={squares[3]} handleClick={() => handleSquareClick(3)} />
          <Square value={squares[4]} handleClick={() => handleSquareClick(4)} />
          <Square value={squares[5]} handleClick={() => handleSquareClick(5)} />
      </div>

      <div className="flex">
          <Square value={squares[6]} handleClick={() => handleSquareClick(6)} />
          <Square value={squares[7]} handleClick={() => handleSquareClick(7)} />
          <Square value={squares[8]} handleClick={() => handleSquareClick(8)} />
      </div>
      

    </>
  );
}

function Game() {
    const [history, setHistory] = useState([Array(9).fill(null)]);
    const [currentMove, setCurrentMove] = useState(0);
    const xIsNext = currentMove % 2 === 0;
    const currentSquares = history[currentMove];

  const handlePlay = (nextSquares) => {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  };

  const jumpTo = (move) => {
    setCurrentMove(move);
  };

  const moves = history.map((squares, move) => {
    const description = move ? 
      `Go to move #${move}` :
      'Go to game start';
    return (
      <li key={move} className="mt-2">
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={() => jumpTo(move)}
        >
          {description}
        </button>
      </li>
    );
  });

  return (
    <div className="flex flex-col items-center mt-10">
      <div>
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div>
        <History moves={moves} />
      </div>
    </div>
  );
}

function History({ moves }) {
  return (
    <div>
      <h2 className="text-2xl mt-4">History</h2>
      <ul>
        {moves}
      </ul>
    </div>
  );
}


function logic(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

export default Game;