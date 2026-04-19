import { useState } from 'react';
import axios from 'axios';
import { Users, Lightbulb, Unlock } from 'lucide-react';

const IDOR = ({ difficulty }) => {
  const [userId, setUserId] = useState('1');
  const [secretData, setSecretData] = useState(null);
  const [errorDetails, setErrorDetails] = useState('');

  const fetchSecret = async (e) => {
    e.preventDefault();
    setSecretData(null);
    setErrorDetails('');
    try {
      // Notice we are passing a mock header to simulate the "currently logged in" user.
      // In a real IDOR, the backend trusts the parameter (URI) instead of the session state.
      // E.g. Requester is user 1, but they are asking for user 2.
      const res = await axios.get(`/auth/user/${userId}`, {
          headers: { 'x-user-id': '1' } 
      });
      setSecretData(res.data.data);
    } catch (err) {
      setErrorDetails(err.response?.data?.error || err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Insecure Direct Object Reference (IDOR)</h2>
        <p className="text-base-content/70 mt-2">Access data belonging to other users without authorization.</p>
      </div>

      <div className="card bg-base-100 shadow-xl border border-base-200">
        <div className="card-body">
          <div className="flex justify-between items-start mb-6 border-b border-base-200 pb-4">
              <div>
                <h3 className="card-title text-lg flex items-center gap-2"><Unlock size={18}/> View Account Details</h3>
                <p className="text-sm text-base-content/60">You are logged in as <span className="badge badge-primary font-mono badge-sm">user_id: 1</span></p>
              </div>
          </div>
          
          <form onSubmit={fetchSecret} className="flex gap-4 items-end">
            <div className="form-control flex-1">
               <label className="label">
                  <span className="label-text">Select Account Profile to View</span>
               </label>
               <select 
                  className="select select-bordered w-full font-mono text-sm"
                  value={userId}
                  onChange={e => setUserId(e.target.value)}
               >
                   <option value="1">My Profile (User 1)</option>
                   <option value="2">Neo's Profile (User 2)</option>
                   <option value="3">Morpheus's Profile (User 3)</option>
                   <option value="4">Trinity's Profile (User 4)</option>
               </select>
            </div>
            <button className="btn btn-secondary w-32">View Profile</button>
          </form>

          {secretData && (
            <div className="mt-8 p-6 bg-success/10 border border-success/30 rounded-xl">
                 <h4 className="font-bold text-success flex items-center gap-2 mb-4"><Users size={18}/> Profile Data Found</h4>
                 <div className="grid grid-cols-[100px_1fr] gap-2 text-sm font-mono bg-base-100 p-4 rounded border border-base-200">
                    <div className="text-base-content/50">User ID:</div>
                    <div>{secretData.user_id}</div>
                    <div className="text-base-content/50">Secret:</div>
                    <div className="text-error font-bold">{secretData.secret_data}</div>
                 </div>
            </div>
          )}

          {errorDetails && (
             <div className="mt-8 p-4 bg-error/10 border border-error/30 text-error rounded-xl text-sm font-mono flex items-center gap-3">
                 <Unlock className="shrink-0"/>
                 {errorDetails}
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
              <strong className="text-primary">How IDOR works:</strong>
              <p>The application takes user-supplied input (the dropdown passes 1, 2, 3, etc.) to query the database directly. If the application doesn't verify that the currently logged-in user is authorized to view that specific record, it will return the data.</p>
              <p className="mt-2 text-info italic">Try asking for user 2 while the security level is Low.</p>
            </div>
            <div>
              <strong className="text-primary">Defense Mechanism:</strong>
              <p>When you switch to High difficulty, the backend compares the requested ID against your trusted session token (mocked here as checking `x-user-id` header).</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IDOR;
