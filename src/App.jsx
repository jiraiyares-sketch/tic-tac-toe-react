
import Board from './components/Board/Board';
import './App.css';

function App() {
  return (
    <div className="app">

      <h1>Jogo da Velha</h1>

      <p>
        Jogo para dois jogadores: X e O
      </p>

      <Board />

    </div>
  );
}

export default App;
