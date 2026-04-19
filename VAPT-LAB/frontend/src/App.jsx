import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from './components/Sidebar';
import DifficultyToggle from './components/DifficultyToggle';

// Pages Placeholder
import Home from './pages/Home';
import SQLi from './pages/SQLi';
import XSS from './pages/XSS';
import CommandInjection from './pages/CommandInjection';
import IDOR from './pages/IDOR';
import SSRF from './pages/SSRF';

axios.defaults.baseURL = 'http://localhost:4000/api';
axios.defaults.withCredentials = true;

function App() {
  const [difficulty, setDifficulty] = useState('Low');
  const [secureMode, setSecureMode] = useState(false);

  useEffect(() => {
    // Check initial health/secure mode
    axios.get('/health').then(res => {
      setSecureMode(res.data.secureMode);
      setDifficulty(res.data.difficulty);
    }).catch(err => console.error("Backend not running", err));
  }, []);

  const handleDifficultyChange = async (newDiff) => {
    try {
      await axios.post('/auth/set-difficulty', { difficulty: newDiff });
      setDifficulty(newDiff);
      // Optional: clear tokens or reset state if needed
    } catch (error) {
      console.error('Failed to set difficulty', error);
    }
  };

  return (
    <Router>
      <div className="flex h-screen bg-base-300 text-base-content overflow-hidden">
        <Sidebar />

        <div className="flex-1 flex flex-col relative w-full h-full overflow-y-auto">
          <header className="bg-base-200 border-b border-base-100 p-4 flex justify-between items-center sticky top-0 z-10 w-full">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              CyberVAPT
            </h1>
            <DifficultyToggle
              difficulty={difficulty}
              onChange={handleDifficultyChange}
              secureMode={secureMode}
            />
          </header>

          <main className="flex-1 p-6 w-full max-w-7xl mx-auto">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/sqli" element={<SQLi difficulty={difficulty} />} />
              <Route path="/xss" element={<XSS difficulty={difficulty} />} />
              <Route path="/cmd" element={<CommandInjection difficulty={difficulty} />} />
              <Route path="/idor" element={<IDOR difficulty={difficulty} />} />
              <Route path="/ssrf" element={<SSRF difficulty={difficulty} />} />
              {/* Add more routes here */}
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
