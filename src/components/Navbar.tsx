import { Link, useLocation } from 'react-router-dom';
import { Shield, LayoutDashboard, Home, Search } from 'lucide-react';

export function Navbar() {
  const location = useLocation();

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 glass-panel rounded-full border border-cyber-blue/30 flex items-center gap-8 shadow-[0_0_30px_rgba(34,211,238,0.15)]">
      <div className="flex items-center gap-2 pr-4 border-r border-white/10">
        <Shield className="text-cyber-blue w-5 h-5 shadow-[0_0_10px_#00f0ff]" />
        <span className="font-rajdhani font-bold text-white tracking-tighter uppercase text-sm">Sentinel-X</span>
      </div>
      
      <div className="flex items-center gap-6">
        <Link 
          to="/" 
          className={`flex items-center gap-2 text-xs font-mono uppercase tracking-widest transition-all ${
            location.pathname === '/' ? 'text-cyber-blue text-glow' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Home size={14} />
          <span>Intel</span>
        </Link>
        
        <Link 
          to="/dashboard" 
          className={`flex items-center gap-2 text-xs font-mono uppercase tracking-widest transition-all ${
            location.pathname === '/dashboard' ? 'text-cyber-blue text-glow' : 'text-slate-400 hover:text-white'
          }`}
        >
          <LayoutDashboard size={14} />
          <span>Command</span>
        </Link>

        <Link 
          to="/trace" 
          className={`flex items-center gap-2 text-xs font-mono uppercase tracking-widest transition-all ${
            location.pathname === '/trace' ? 'text-cyber-blue text-glow' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Search size={14} />
          <span>Trace</span>
        </Link>
      </div>

      <div className="hidden sm:block pl-4 border-l border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-cyber-success animate-pulse"></div>
          <span className="text-[10px] font-mono text-cyber-success uppercase">Node: Active</span>
        </div>
      </div>
    </nav>
  );
}
