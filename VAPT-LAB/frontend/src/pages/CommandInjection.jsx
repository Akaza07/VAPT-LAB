import { useState } from 'react';
import axios from 'axios';
import { TerminalSquare, Lightbulb, ServerCrash } from 'lucide-react';

const CommandInjection = ({ difficulty }) => {
  const [ip, setIp] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePing = async (e) => {
    e.preventDefault();
    if(!ip) return;
    
    setLoading(true);
    setOutput('');
    try {
      const res = await axios.post('/injection/command', { ip });
      setOutput(res.data.output || 'No output returned.');
    } catch (err) {
      setOutput(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Command Injection</h2>
        <p className="text-base-content/70 mt-2">Execute arbitrary operating system commands on the host server.</p>
      </div>

      <div className="card bg-base-100 shadow-xl border border-base-200">
        <div className="card-body">
          <h3 className="card-title text-lg flex items-center gap-2"><ServerCrash size={18}/> Network Diagnostic Tool</h3>
          <p className="text-sm text-base-content/60 mb-4">Ping an IP address to check if it is alive.</p>
          
          <form onSubmit={handlePing}>
            <div className="form-control mb-4">
               <label className="label">
                  <span className="label-text font-semibold">IP Address or Domain</span>
               </label>
               <div className="join w-full">
                  <input 
                      type="text" 
                      placeholder="e.g. 8.8.8.8" 
                      className="input input-bordered w-full join-item font-mono" 
                      value={ip}
                      onChange={e => setIp(e.target.value)}
                  />
                  <button className="btn btn-primary join-item w-32" disabled={loading}>
                      {loading ? <span className="loading loading-spinner loading-sm"></span> : 'Ping'}
                  </button>
               </div>
            </div>
          </form>

          {output && (
            <div className="mt-4">
                <label className="label">
                    <span className="label-text font-semibold flex items-center gap-2">
                        <TerminalSquare size={14}/> Output
                    </span>
                </label>
                <div className="bg-[#1e1e1e] text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto whitespace-pre-wrap min-h-[100px] border border-base-300 shadow-inner">
                   {output}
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
              <strong className="text-primary">Unix Command Separators:</strong>
              <p>In low security mode, the backend directly concatenates the input into a bash command (`ping -c 1 {`{input}`}`). You can use separators like <code>;</code>, <code>&amp;&amp;</code>, or <code>|</code> to append your own commands.</p>
              <code className="bg-base-300 px-1 rounded text-error mt-2 md:block break-all">8.8.8.8; ls -la</code>
            </div>
            <div>
              <strong className="text-primary">Advanced Exploitation:</strong>
              <p>Try reading sensitive files like the source code or local passwd file.</p>
              <code className="bg-base-300 px-1 rounded text-error mt-1 md:block break-all">127.0.0.1 && cat /etc/passwd</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommandInjection;
