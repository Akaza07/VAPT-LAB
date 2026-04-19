 import { useState, useEffect } from 'react';
import axios from 'axios';
import { MessageSquare, Lightbulb, ShieldX } from 'lucide-react';

const XSS = ({ difficulty }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [author, setAuthor] = useState('Guest');

  const fetchComments = async () => {
    try {
      const res = await axios.get('/injection/xss/comments');
      setComments(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchComments();
  }, []);

  const handlePost = async (e) => {
    e.preventDefault();
    if(!newComment) return;
    try {
      await axios.post('/injection/xss/comments', { content: newComment, author });
      setNewComment('');
      fetchComments();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Cross-Site Scripting (XSS)</h2>
        <p className="text-base-content/70 mt-2">Inject malicious client-side scripts into the application.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Comment Form */}
        <div className="lg:col-span-1">
          <div className="card bg-base-100 shadow-xl border border-base-200">
            <div className="card-body">
              <h3 className="card-title text-lg flex items-center gap-2"><MessageSquare size={18}/> Leave a Comment</h3>
              
              <form onSubmit={handlePost} className="space-y-4 mt-4">
                <div className="form-control">
                  <input 
                    type="text" 
                    placeholder="Name" 
                    className="input input-sm input-bordered w-full" 
                    value={author}
                    onChange={e => setAuthor(e.target.value)}
                  />
                </div>
                <div className="form-control">
                  <textarea 
                    placeholder="Write something..." 
                    className="textarea textarea-bordered w-full h-32" 
                    value={newComment}
                    onChange={e => setNewComment(e.target.value)}
                  />
                </div>
                <button className="btn btn-primary w-full shadow-md">Post Comment</button>
              </form>
            </div>
          </div>
        </div>

        {/* Comments Feed - Vulnerable rendering */}
        <div className="lg:col-span-2">
           <div className="bg-base-200 rounded-xl p-6 h-[500px] overflow-y-auto border border-base-300">
             <h3 className="font-bold text-lg mb-6 flex items-center gap-2"><ShieldX className="text-error" size={18}/> Vulnerable Feed</h3>
             
             {comments.length === 0 ? (
                 <p className="text-base-content/50 italic">No comments yet.</p>
             ) : (
                <div className="space-y-4">
                    {comments.map((comment) => (
                        <div key={comment.id} className="chat chat-start">
                           <div className="chat-header font-bold text-xs mb-1">
                              {comment.author}
                           </div>
                           {/* DANGEROUS RENDER: This intentionally causes XSS if not encoded by backend */}
                           <div 
                              className="chat-bubble chat-bubble-primary break-words max-w-[80%]"
                              dangerouslySetInnerHTML={{ __html: comment.content }}
                           />
                        </div>
                    ))}
                </div>
             )}
           </div>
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
              <strong className="text-primary">Basic Alert:</strong>
              <p>Try sending a simple script to see if it executes. You might need to refresh.</p>
              <code className="bg-base-300 px-1 rounded text-error mt-1 md:block break-all">{`<img src=x onerror=alert('XSS')>`}</code>
            </div>
            <div>
              <strong className="text-primary">Cookie Stealer:</strong>
              <p>In a real attack, you would send the cookie to an external server. Since this is local, you can just alert it:</p>
              <code className="bg-base-300 px-1 rounded text-error mt-1 md:block break-all">{`<script>alert(document.cookie)</script>`}</code>
              <p className="text-xs mt-2 italic text-warning">Note: React sanitizes standard {`<script>`} tags injected via dangerouslySetInnerHTML. Stick to HTML event handlers (e.g., onerror, onload) for easier exploitation here.</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default XSS;
