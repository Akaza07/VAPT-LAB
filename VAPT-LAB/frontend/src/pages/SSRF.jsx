import { useState } from 'react';
import axios from 'axios';
import { Globe, Lightbulb, Image as ImageIcon } from 'lucide-react';

const SSRF = ({ difficulty }) => {
  const [url, setUrl] = useState('https://jsonplaceholder.typicode.com/todos/1');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFetch = async (e) => {
    e.preventDefault();
    if(!url) return;
    
    setLoading(true);
    setResult(null);
    try {
      const res = await axios.post('/files/ssrf/fetch', { url });
      setResult({ type: 'success', data: res.data });
    } catch (err) {
      setResult({ type: 'error', data: err.response?.data?.error || err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Server-Side Request Forgery (SSRF)</h2>
        <p className="text-base-content/70 mt-2">Force the server to make requests on your behalf, potentially accessing internal networks.</p>
      </div>

      <div className="card bg-base-100 shadow-xl border border-base-200">
        <div className="card-body">
          <h3 className="card-title text-lg flex items-center gap-2"><Globe size={18}/> Web Proxy Tool</h3>
          <p className="text-sm text-base-content/60 mb-4">Enter a URL to fetch its contents via the server.</p>
          
          <form onSubmit={handleFetch}>
            <div className="form-control mb-4">
               <div className="join w-full">
                  <input 
                      type="text" 
                      placeholder="https://example.com" 
                      className="input input-bordered w-full join-item font-mono text-sm" 
                      value={url}
                      onChange={e => setUrl(e.target.value)}
                  />
                  <button className="btn btn-primary join-item w-32" disabled={loading}>
                      {loading ? <span className="loading loading-spinner loading-sm"></span> : 'Fetch'}
                  </button>
               </div>
            </div>
          </form>

          {result && (
            <div className="mt-4">
                 <h4 className="font-semibold text-sm mb-2 text-base-content/70 flex items-center gap-2">
                     <ImageIcon size={14} /> Result
                 </h4>
                <div className={`p-4 rounded-lg font-mono text-sm overflow-x-auto whitespace-pre-wrap max-h-[300px] border border-base-300 shadow-inner ${result.type === 'error' ? 'bg-error/10 text-error' : 'bg-[#1e1e1e] text-base-100'}`}>
                   {typeof result.data === 'object' ? JSON.stringify(result.data, null, 2) : result.data}
                </div>
            </div>
          )}
        </div>
      </div>

      {/* Hints */}
      <div className="collapse collapse-arrow border border-base-300 bg-base-200 mt-8">
        <input type="checkbox" /> 
        <div className="collapse-title text-lg font-medium flex items-center gap-2">
          <Lightbulb className="text-warning" size={20} /> View Hints & Exploits
        </div>
        <div className="collapse-content"> 
          <div className="space-y-4 text-sm text-base-content/80 mt-2">
            <div>
              <strong className="text-primary">Port Scanning & Internal Access:</strong>
              <p>In low security mode, the server will blindly fetch whatever you tell it to. You can use this to scan local ports on the server container or access metadata APIs.</p>
            </div>
            <div>
              <strong className="text-primary">Payload Examples:</strong>
              <ul className="list-disc leading-loose mt-2 ml-4">
                  <li><code className="bg-base-300 px-1 rounded text-error md:block break-all">http://localhost:5000/api/health</code> (Checks if backend health is reachable internally)</li>
                  <li><code className="bg-base-300 px-1 rounded text-error mt-1 md:block break-all">http://169.254.169.254/latest/meta-data/</code> (If hosted on AWS, steals cloud metadata)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SSRF;
