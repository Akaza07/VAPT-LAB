import { ShieldAlert, Info, Key, Server, FileSearch } from 'lucide-react';

const Home = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-gradient-to-br from-base-200 to-base-300 p-8 rounded-2xl border border-base-100 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
            <ShieldAlert size={200} />
        </div>
        <h1 className="text-4xl font-black tracking-tight mb-4 text-primary relative z-10">
          Welcome to CyberVAPT Lab
        </h1>
        <p className="text-lg text-base-content/80 max-w-2xl relative z-10">
          A comprehensive environment for practicing web application penetration testing. 
          Select a vulnerability from the sidebar to begin your training.
        </p>
        
        <div className="mt-8 flex gap-4 relative z-10">
            <div className="badge badge-error badge-lg gap-2 p-4 font-bold shadow-sm shadow-error/20">
                <ShieldAlert size={16} /> Intentionally Vulnerable
            </div>
            <div className="badge badge-outline badge-lg p-4 font-mono text-base-content/60">
                v1.0.0
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <FeatureCard 
            icon={<Key className="text-secondary" size={24} />}
            title="Authentication Flaws"
            desc="Practice JWT manipulation, IDOR, and weak session management."
        />
        <FeatureCard 
            icon={<Server className="text-accent" size={24} />}
            title="Injection Attacks"
            desc="Exploit SQL Injection, Command Injection, and NoSQL flaws."
        />
        <FeatureCard 
            icon={<FileSearch className="text-info" size={24} />}
            title="File Operations"
            desc="Test Path Traversal (LFI) and Server-Side Request Forgery."
        />
      </div>

      <div className="alert alert-warning shadow-lg border-l-4 border-l-warning mt-12 bg-warning/10 text-warning-content">
        <Info className="shrink-0" />
        <div>
          <h3 className="font-bold">Rules of Engagement</h3>
          <div className="text-sm">Never deploy this application on a public-facing network without enabling <code>SECURE_MODE</code>. Do not run destructive payloads (like <code>rm -rf</code>) during command injection practice as it runs on the host container.</div>
        </div>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
    <div className="bg-base-100 p-6 rounded-xl border border-base-200 hover:border-primary/50 transition-colors shadow-sm hover:shadow-md group">
        <div className="bg-base-200 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            {icon}
        </div>
        <h3 className="font-bold text-lg mb-2">{title}</h3>
        <p className="text-sm text-base-content/70">{desc}</p>
    </div>
)

export default Home;
