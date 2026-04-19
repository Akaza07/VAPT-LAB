import { Shield, ShieldAlert, ShieldCheck } from 'lucide-react';

const DifficultyToggle = ({ difficulty, onChange, secureMode }) => {
  
  if (secureMode) {
      return (
          <div className="flex items-center gap-2 px-4 py-2 bg-success/10 text-success rounded-full border border-success/20">
              <ShieldCheck size={18} />
              <span className="text-sm font-semibold tracking-wide">SECURE MODE FORCED</span>
          </div>
      );
  }

  return (
    <div className="flex items-center gap-3 bg-base-100 p-1.5 rounded-full shadow-inner border border-base-200">
      <span className="text-xs font-semibold px-2 text-base-content/70">Level:</span>
      <div className="flex gap-1">
        <button
          onClick={() => onChange('Low')}
          className={`px-3 py-1 text-xs font-semibold rounded-full transition-all duration-300 flex items-center gap-1.5 ${
            difficulty === 'Low'
              ? 'bg-error text-error-content shadow-md shadow-error/20'
              : 'text-base-content/60 hover:bg-base-200 hover:text-base-content'
          }`}
        >
          <ShieldAlert size={14} className={difficulty === 'Low' ? 'animate-pulse' : ''} />
          Low
        </button>
        
        <button
          onClick={() => onChange('Medium')}
          className={`px-3 py-1 text-xs font-semibold rounded-full transition-all duration-300 flex items-center gap-1.5 ${
            difficulty === 'Medium'
              ? 'bg-warning text-warning-content shadow-md shadow-warning/20'
              : 'text-base-content/60 hover:bg-base-200 hover:text-base-content'
          }`}
        >
          <ShieldAlert size={14} />
          Medium
        </button>

        <button
          onClick={() => onChange('High')}
          className={`px-3 py-1 text-xs font-semibold rounded-full transition-all duration-300 flex items-center gap-1.5 ${
            difficulty === 'High'
              ? 'bg-success text-success-content shadow-md shadow-success/20'
              : 'text-base-content/60 hover:bg-base-200 hover:text-base-content'
          }`}
        >
          <Shield size={14} />
          High
        </button>
      </div>
    </div>
  );
};

export default DifficultyToggle;
