import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { MiniGame } from './pages/MiniGame';
import './App.css';

function Home() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Mini Games</h1>
        <p>Choose a game to play!</p>
        <Link to="/minigame" className="play-button">Play Infinite Stairs</Link>
      </header>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/minigame" element={<MiniGame />} />
      </Routes>
    </Router>
  );
}

export default App;
