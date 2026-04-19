import { useState } from 'react';
import axios from 'axios';
import { Terminal, Lightbulb, Search } from 'lucide-react';

const SQLi = ({ difficulty }) => {
  const [username, setUsername] = [useState(''), useState('')]; // Just using raw state
  const [uName, setUName] = useState('');
  const [password, setPassword] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [loginResult, setLoginResult] = useState(null);
  const [searchResult, setSearchResult] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/injection/sqli/login', { username: uName, password });
      setLoginResult({ type: 'success', data: res.data });
    } catch (err) {
      setLoginResult({ type: 'error', data: err.response?.data || err.message });
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get(`/injection/sqli/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchResult({ type: 'success', data: res.data });
    } catch (err) {
      setSearchResult({ type: 'error', data: err.response?.data || err.message });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-bold">SQL Injection (SQLi)</h2>
          <p className="text-base-content/70 mt-2">Extract or manipulate database information through crafted input.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Login Form Challenge */}
        <div className="card bg-base-100 shadow-xl border border-base-200">
          <div className="card-body">
            <h3 className="card-title text-lg flex items-center gap-2"><Terminal size={18}/> Auth Bypass</h3>
            <p className="text-sm text-base-content/60 mb-4">Try to log in without knowing the password.</p>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="form-control">
                <input 
                  type="text" 
                  placeholder="Username" 
                  className="input input-bordered w-full font-mono text-sm" 
                  value={uName}
                  onChange={e => setUName(e.target.value)}
                />
              </div>
              <div className="form-control">
                <input 
                  type="password" 
                  placeholder="Password" 
                  className="input input-bordered w-full font-mono text-sm" 
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
              </div>
              <button className="btn btn-primary w-full">Login</button>
            </form>

            {loginResult && (
              <div className={`mt-4 p-4 rounded-lg font-mono text-xs overflow-x-auto ${loginResult.type === 'error' ? 'bg-error/10 text-error' : 'bg-success/10 text-success'}`}>
                <pre>{JSON.stringify(loginResult.data, null, 2)}</pre>
              </div>
            )}
          </div>
        </div>

        {/* Search Union Challenge */}
        <div className="card bg-base-100 shadow-xl border border-base-200">
          <div className="card-body">
            <h3 className="card-title text-lg flex items-center gap-2"><Search size={18}/> Error & Union based</h3>
            <p className="text-sm text-base-content/60 mb-4">Search for a user. Can you extract secrets?</p>
            
            <form onSubmit={handleSearch} className="flex gap-2">
              <input 
                type="text" 
                placeholder="Search users..." 
                className="input input-bordered w-full font-mono text-sm" 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
              <button className="btn btn-secondary">Search</button>
            </form>

            {searchResult && (
              <div className={`mt-4 p-4 rounded-lg font-mono text-xs overflow-x-auto h-48 ${searchResult.type === 'error' ? 'bg-error/10 text-error' : 'bg-base-200 text-base-content'}`}>
                <pre>{JSON.stringify(searchResult.data, null, 2)}</pre>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Hints Section */}
      <div className="collapse collapse-arrow border border-base-300 bg-base-200 mt-8">
        <input type="checkbox" /> 
        <div className="collapse-title text-lg font-medium flex items-center gap-2">
          <Lightbulb className="text-warning" size={20} /> View Hints & Exploits
        </div>
        <div className="collapse-content"> 
          <div className="space-y-4 text-sm text-base-content/80 mt-2">
            <div>
              <strong className="text-primary">Auth Bypass:</strong>
              <p>In low difficulty, the query concatenates strings natively. Try username: <code className="bg-base-300 px-1 rounded text-error">' OR 1=1--</code></p>
            </div>
            <div>
              <strong className="text-primary">Union Based (sqlite):</strong>
              <p>Find the table structure. Try search query: <code className="bg-base-300 px-1 rounded text-error">a' UNION SELECT 1, sql, 3 FROM sqlite_master--</code></p>
              <p>Then extract secrets: <code className="bg-base-300 px-1 rounded text-error">a' UNION SELECT 1, secret_data, 3 FROM secrets--</code></p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default SQLi;
