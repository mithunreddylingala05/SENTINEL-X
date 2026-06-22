import { useState, FormEvent } from 'react';
import { 
  Search, 
  User, 
  MapPin, 
  Fingerprint, 
  Database, 
  Share2, 
  Globe,
  Lock,
  Eye,
  Crosshair,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';

export function DeepTrace() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (!searchTerm) return;
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setShowResults(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-cyber-darker text-slate-300 py-32 px-8 overflow-hidden relative">
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyber-blue/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-0.5 bg-cyber-blue"></div>
            <span className="font-mono text-cyber-blue tracking-[0.3em] text-sm uppercase">Subject Probe</span>
            <div className="w-12 h-0.5 bg-cyber-blue"></div>
          </div>
          <h1 className="font-rajdhani text-5xl md:text-7xl font-bold text-white mb-6">Deep Trace <span className="text-cyber-blue">AI</span></h1>
          <p className="text-slate-400 font-sans max-w-2xl mx-auto text-lg">
            Cross-reference biometric data, social graphs, and financial records in real-time across decentralized networks.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-20">
          <form onSubmit={handleSearch} className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyber-blue to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative flex items-center bg-cyber-dark border border-cyber-blue/30 rounded-lg overflow-hidden glass-panel">
              <Search className="ml-6 text-cyber-blue w-5 h-5" />
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Enter Alias, ID, or Biometric Hash..."
                className="w-full bg-transparent py-6 px-4 text-white font-mono focus:outline-none placeholder:text-slate-600"
              />
              <button 
                type="submit"
                className="bg-cyber-blue hover:bg-cyber-blue/80 text-cyber-dark px-8 py-6 font-mono font-bold transition-all flex items-center gap-2 group-hover:pr-10"
              >
                {isSearching ? <div className="w-5 h-5 border-2 border-cyber-dark border-t-transparent rounded-full animate-spin"></div> : 'PROBE'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-4 flex gap-6 justify-center overflow-x-auto pb-2">
              {['Social Graph', 'Biometrics', 'Darkweb Meta', 'Crypto Flow'].map((tag, i) => (
                <div key={i} className="flex items-center gap-2 text-[10px] font-mono text-slate-500 uppercase">
                  <div className="w-1 h-1 rounded-full bg-cyber-blue/40"></div>
                  {tag}
                </div>
              ))}
            </div>
          </form>
        </div>

        {showResults ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-10 duration-700">
            {/* Subject Profile */}
            <div className="glass-panel p-8 rounded-2xl border-t-4 border-cyber-blue relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Fingerprint size={120} className="text-cyber-blue" />
              </div>
              <div className="flex flex-col items-center mb-8 relative z-10">
                <div className="w-32 h-32 rounded-full border-2 border-cyber-blue p-1 mb-4 relative">
                  <div className="absolute inset-0 border border-cyber-blue/30 rounded-full animate-ping opacity-20"></div>
                  <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center overflow-hidden">
                    <User size={64} className="text-slate-600" />
                  </div>
                </div>
                <h3 className="font-rajdhani text-2xl font-bold text-white tracking-tight">SUBJECT-ALPHA-7</h3>
                <div className="font-mono text-xs text-cyber-blue uppercase tracking-widest">Priority: High Risk</div>
              </div>
              
              <div className="space-y-4 font-mono text-[11px] relative z-10">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-500">PROBABILITY MATCH</span>
                  <span className="text-cyber-success">98.42%</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-500">LAST SEEN</span>
                  <span className="text-white">Berlin - Node 42</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-500">KNOWN ALIASES</span>
                  <span className="text-white">"Shadow-X", "Null_Ptr"</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">CLEARANCE</span>
                  <span className="text-cyber-alert">RESTRICTED</span>
                </div>
              </div>

              <button className="w-full mt-8 py-3 bg-white/5 border border-white/10 rounded font-mono text-xs text-white hover:bg-white/10 transition-all uppercase tracking-widest">
                Export Dossier
              </button>
            </div>

            {/* Association Graph Simulation */}
            <div className="lg:col-span-2 space-y-8">
              <div className="glass-panel p-8 rounded-2xl h-full flex flex-col">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <Share2 className="text-cyber-blue w-5 h-5" />
                    <h3 className="font-mono text-sm uppercase tracking-widest text-white">Network Associations</h3>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-cyber-blue"></div>
                    <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                    <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                  </div>
                </div>
                
                <div className="flex-1 relative flex items-center justify-center border border-white/5 rounded-xl bg-cyber-dark/30 min-h-[300px]">
                  <div className="absolute inset-0 cyber-grid opacity-10"></div>
                  
                  <div className="relative z-10 w-16 h-16 rounded-full border-2 border-cyber-blue flex items-center justify-center bg-cyber-dark shadow-[0_0_20px_rgba(34,211,238,0.2)]">
                    <Crosshair className="text-cyber-blue w-6 h-6 animate-pulse" />
                  </div>

                  <div className="absolute w-40 h-[1px] bg-gradient-to-r from-cyber-blue to-transparent rotate-[30deg]"></div>
                  <div className="absolute w-40 h-[1px] bg-gradient-to-r from-cyber-blue to-transparent -rotate-[45deg]"></div>
                  <div className="absolute w-40 h-[1px] bg-gradient-to-r from-cyber-blue to-transparent rotate-[160deg]"></div>

                  <div className="absolute top-1/4 right-1/4 w-10 h-10 rounded-full border border-purple-500/50 bg-cyber-dark flex items-center justify-center">
                    <Database className="text-purple-500 w-4 h-4" />
                  </div>
                  <div className="absolute bottom-1/4 left-1/4 w-10 h-10 rounded-full border border-cyber-alert/50 bg-cyber-dark flex items-center justify-center">
                    <ShieldAlert className="text-cyber-alert w-4 h-4" />
                  </div>
                  <div className="absolute top-1/2 left-1/4 w-8 h-8 rounded-full border border-slate-700 bg-cyber-dark flex items-center justify-center">
                    <Globe className="text-slate-500 w-3 h-3" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-8">
                  {[
                    { label: 'Connections', val: '1,204' },
                    { label: 'Threat Index', val: '8.4/10' },
                    { label: 'Activity', val: 'V.High' }
                  ].map((stat, i) => (
                    <div key={i} className="text-center p-3 bg-white/5 rounded-lg">
                      <div className="text-[10px] font-mono text-slate-500 uppercase mb-1">{stat.label}</div>
                      <div className="text-sm font-rajdhani font-bold text-white uppercase">{stat.val}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 opacity-40 grayscale group-hover:grayscale-0 transition-all duration-1000">
            {[
              { icon: Eye, title: 'Neural Surveillance', desc: 'Predictive behavioral analysis' },
              { icon: Lock, title: 'Quantum Encryption', desc: 'Secure decentralized storage' },
              { icon: MapPin, title: 'Geo-Fencing', desc: 'International asset protection' }
            ].map((feature, i) => (
              <div key={i} className="glass-panel p-8 rounded-2xl border-t-2 border-white/10">
                <feature.icon className="text-slate-500 mb-4" size={32} />
                <h4 className="font-rajdhani text-xl font-bold text-white mb-2">{feature.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed font-sans">{feature.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
