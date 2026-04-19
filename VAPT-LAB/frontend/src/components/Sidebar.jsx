import { Link, useLocation } from 'react-router-dom';
import { ShieldAlert, Bug, Hash, FileCode, Users, Terminal } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Introduction', path: '/', icon: <ShieldAlert size={18} /> },
    { name: 'SQL Injection', path: '/sqli', icon: <Hash size={18} /> },
    { name: 'Cross-Site Scripting', path: '/xss', icon: <FileCode size={18} /> },
    { name: 'Command Injection', path: '/cmd', icon: <Terminal size={18} /> },
    { name: 'IDOR', path: '/idor', icon: <Users size={18} /> },
    { name: 'SSRF', path: '/ssrf', icon: <Bug size={18} /> },
  ];

  return (
    <div className="w-64 bg-base-200 border-r border-base-100 h-full flex flex-col shrink-0">
      <div className="p-4 border-b border-base-100">
        <h2 className="text-xl font-bold font-mono tracking-tight text-primary flex items-center gap-2">
          <Bug className="text-error" /> VAPT Lab
        </h2>
        <p className="text-xs text-base-content/60 mt-1">Practice targets</p>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                isActive 
                  ? 'bg-primary/10 text-primary font-medium' 
                  : 'text-base-content/80 hover:bg-base-100 hover:text-base-content'
              }`}
            >
              {item.icon}
              <span className="text-sm">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 text-xs text-base-content/40 text-center border-t border-base-100">
        CyberVAPT © 2026<br/>
        For Educational Purposes Only
      </div>
    </div>
  );
};

export default Sidebar;
