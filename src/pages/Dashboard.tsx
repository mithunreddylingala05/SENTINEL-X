import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BarChart3, 
  Shield, 
  Map as MapIcon, 
  Bell, 
  Search, 
  Activity, 
  Terminal, 
  Globe, 
  Cpu,
  Zap,
  Lock,
  Eye,
  AlertTriangle,
  User,
  Settings,
  Database,
  Crosshair,
  ShieldAlert
} from 'lucide-react';

export function Dashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('Analytics');
  const navigate = useNavigate();
  
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { label: 'Active Threats', value: '142', color: 'text-cyber-alert', icon: AlertTriangle },
    { label: 'Network Scan', value: '98.2%', color: 'text-cyber-blue', icon: Activity },
    { label: 'Bypass Attempts', value: '1,042', color: 'text-cyber-warning', icon: Lock },
    { label: 'Encrypted Nodes', value: '42,019', color: 'text-cyber-success', icon: Cpu },
  ];

  const alerts = [
    { time: '20:42:01', msg: 'Quantum-layer intrusion detected in Node-7', type: 'critical' },
    { time: '20:41:45', msg: 'Deep-fake signature matched in Singapore region', type: 'warning' },
    { time: '20:40:12', msg: 'System backup synchronized to orbital relay', type: 'info' },
    { time: '20:38:55', msg: 'Unauthorized access attempt blocked - IP: 192.168.0.XX', type: 'critical' },
    { time: '20:35:22', msg: 'Neural network training cycle 441 completed', type: 'info' },
  ];

  const handleTabClick = (label: string) => {
    if (label === 'Deep Trace') {
      navigate('/trace');
    } else {
      setActiveTab(label);
    }
  };

  return (
    <div className="flex h-screen bg-cyber-darker text-slate-300 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 border-r border-cyber-blue/10 glass-panel flex flex-col z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded bg-cyber-blue flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.4)]">
            <Shield className="text-cyber-dark w-6 h-6" />
          </div>
          <span className="hidden lg:block font-rajdhani font-bold text-xl tracking-tight text-white uppercase">
            SENTINEL-X
          </span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {[
            { icon: BarChart3, label: 'Analytics' },
            { icon: MapIcon, label: 'Geo-Intelligence' },
            { icon: Eye, label: 'Surveillance' },
            { icon: Terminal, label: 'Deep Trace' },
            { icon: Globe, label: 'Global Feed' },
            { icon: Settings, label: 'Configurations' },
          ].map((item, i) => (
            <button 
              key={i}
              onClick={() => handleTabClick(item.label)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all ${
                activeTab === item.label 
                  ? 'bg-cyber-blue/10 text-cyber-blue border border-cyber-blue/20' 
                  : 'hover:bg-white/5 text-slate-400'
              }`}
            >
              <item.icon size={20} />
              <span className="hidden lg:block font-mono text-xs uppercase tracking-wider">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-cyber-blue/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center border border-cyber-blue/30">
              <User size={16} />
            </div>
            <div className="hidden lg:block">
              <div className="text-xs font-bold text-white">ADM. MITHUN</div>
              <div className="text-[10px] text-cyber-success flex items-center gap-1 uppercase">
                <div className="w-1.5 h-1.5 rounded-full bg-cyber-success animate-pulse"></div>
                LVL-9 Clearance
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-20 border-b border-cyber-blue/10 glass-panel px-8 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 className="font-rajdhani text-2xl font-bold text-white uppercase tracking-widest hidden md:block">
              Operations Center / {activeTab}
            </h1>
            <div className="relative group hidden lg:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
              <input 
                type="text" 
                placeholder="PROBE NETWORK..." 
                className="bg-cyber-dark/50 border border-cyber-blue/20 rounded-full py-2 pl-10 pr-4 text-xs font-mono focus:outline-none focus:border-cyber-blue transition-all w-64"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex flex-col items-end">
              <div className="font-mono text-sm text-cyber-blue tabular-nums">
                {currentTime.toLocaleTimeString()}
              </div>
              <div className="text-[10px] text-slate-500 uppercase">
                {currentTime.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
            </div>
            <div className="relative">
              <Bell className="text-slate-400 hover:text-cyber-blue cursor-pointer transition-colors" size={20} />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-cyber-alert rounded-full"></div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-cyber-darker/50">
          {activeTab === 'Analytics' && (
            <>
              {/* Stats Bar */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-stats gap-6">
                {stats.map((stat, i) => (
                  <div key={i} className="glass-panel p-6 rounded-xl border-l-4 border-l-current transition-all hover:scale-105" style={{ color: `var(--cyber-${stat.color.split('-')[2]})` }}>
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2 bg-white/5 rounded-lg">
                        <stat.icon className={stat.color} size={24} />
                      </div>
                      <span className="text-[10px] font-mono uppercase bg-white/5 px-2 py-1 rounded">Reported</span>
                    </div>
                    <div className="text-3xl font-rajdhani font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-xs font-mono text-slate-500 uppercase tracking-wider">{stat.label}</div>
                  </div>
                ))}
              </div>

              <style dangerouslySetInnerHTML={{ __html: `
                .grid-cols-stats {
                  grid-template-columns: repeat(4, minmax(0, 1fr));
                }
              ` }} />

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Map Area */}
                <div className="lg:col-span-2 space-y-8">
                  <div className="glass-panel rounded-xl overflow-hidden h-[450px] relative">
                    <div className="absolute top-4 left-4 z-10 flex gap-2">
                      <div className="px-3 py-1 bg-cyber-blue/20 border border-cyber-blue/40 rounded text-[10px] font-mono text-cyber-blue uppercase">
                        Live Feed
                      </div>
                      <div className="px-3 py-1 bg-white/5 border border-white/10 rounded text-[10px] font-mono text-slate-400 uppercase">
                        Layer-03
                      </div>
                    </div>
                    <div className="absolute inset-0 cyber-grid opacity-30"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative w-full h-full p-12 text-center text-cyber-blue font-mono text-xs opacity-50">
                        <div className="w-full h-full border border-cyber-blue/10 rounded-full relative flex items-center justify-center">
                          <div className="absolute inset-0 radar-sweep opacity-20 rounded-full"></div>
                          <div className="w-3/4 h-3/4 border border-cyber-blue/10 rounded-full animate-pulse"></div>
                          <div className="w-1/2 h-1/2 border border-cyber-blue/20 rounded-full"></div>
                          <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-cyber-blue rounded-full shadow-[0_0_10px_#00f0ff]"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Data Table */}
                  <div className="glass-panel rounded-xl overflow-hidden">
                    <div className="p-4 border-b border-cyber-blue/10 flex justify-between items-center bg-white/5">
                      <h3 className="font-mono text-xs uppercase tracking-wider text-white">Target Tracking List</h3>
                      <button className="text-[10px] font-mono text-cyber-blue hover:underline uppercase">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left font-mono text-[11px]">
                        <thead className="bg-white/5 text-slate-500 uppercase">
                          <tr>
                            <th className="px-6 py-3">Subject ID</th>
                            <th className="px-6 py-3">Location</th>
                            <th className="px-6 py-3">Risk Level</th>
                            <th className="px-6 py-3">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {[
                            { id: 'TGT-8841', loc: 'Berlin, DE', risk: 'High', color: 'text-cyber-alert' },
                            { id: 'TGT-1029', loc: 'Tokyo, JP', risk: 'Low', color: 'text-cyber-success' },
                          ].map((tgt, i) => (
                            <tr key={i} className="hover:bg-white/5 transition-colors">
                              <td className="px-6 py-4 text-white font-bold">{tgt.id}</td>
                              <td className="px-6 py-4">{tgt.loc}</td>
                              <td className={`px-6 py-4 ${tgt.color}`}>{tgt.risk}</td>
                              <td className="px-6 py-4">
                                <button className="px-3 py-1 border border-cyber-blue/30 rounded text-[9px] text-cyber-blue uppercase">Detail</button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Stream */}
                <div className="glass-panel rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Zap size={18} className="text-cyber-warning" />
                    <h3 className="font-mono text-sm uppercase tracking-widest text-white">Intelligence Stream</h3>
                  </div>
                  <div className="space-y-4">
                    {alerts.map((alert, i) => (
                      <div key={i}>
                        <div className="flex justify-between text-[9px] font-mono text-slate-500 mb-1">
                          <span>{alert.time}</span>
                          <span className={alert.type === 'critical' ? 'text-cyber-alert' : 'text-cyber-blue'}>{alert.type}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-relaxed font-mono">{alert.msg}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'Geo-Intelligence' && (
            <div className="animate-in fade-in duration-500">
              <div className="glass-panel rounded-xl p-12 h-[600px] flex flex-col items-center justify-center relative overflow-hidden text-center">
                <div className="absolute inset-0 cyber-grid opacity-20"></div>
                <Globe className="w-24 h-24 text-cyber-blue mb-8 animate-pulse shadow-[0_0_50px_rgba(34,211,238,0.2)]" />
                <h2 className="font-rajdhani text-4xl font-bold text-white mb-4 uppercase tracking-[0.2em]">Global Surveillance Cluster</h2>
                <p className="max-w-xl text-slate-400 font-mono text-sm mb-8">
                  Mapping real-time signal intercepts and orbital imagery. Data latency: 9ms.
                </p>
                <div className="grid grid-cols-3 gap-8 w-full max-w-2xl">
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <div className="text-cyber-blue font-mono text-xl mb-1">1,024+</div>
                    <div className="text-[10px] text-slate-500 uppercase">Sat-Links</div>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <div className="text-cyber-success font-mono text-xl mb-1">99.9%</div>
                    <div className="text-[10px] text-slate-500 uppercase">Accuracy</div>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <div className="text-cyber-alert font-mono text-xl mb-1">12</div>
                    <div className="text-[10px] text-slate-500 uppercase">Hotspots</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Surveillance' && (
            <div className="animate-in fade-in duration-500 grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((id) => (
                <div key={id} className="glass-panel aspect-video rounded-xl relative overflow-hidden flex items-center justify-center border border-white/10">
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-cyber-alert animate-pulse"></div>
                    <span className="text-[10px] font-mono text-white uppercase bg-black/40 px-2 py-0.5 rounded">CAM-0{id} - LIVE</span>
                  </div>
                  <div className="absolute inset-0 cyber-grid opacity-10"></div>
                  <Eye className="text-white/10 w-20 h-20" />
                  <div className="absolute bottom-3 right-3 text-[9px] font-mono text-slate-500">35.6762° N, 139.6503° E</div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Global Feed' && (
            <div className="animate-in fade-in duration-500 glass-panel rounded-xl overflow-hidden flex flex-col h-[600px]">
              <div className="p-4 border-b border-white/5 bg-white/5 flex items-center gap-4">
                <Terminal size={14} className="text-cyber-blue" />
                <span className="font-mono text-xs uppercase tracking-widest text-slate-400">Terminal Output - Sentinel Network v4.2</span>
              </div>
              <div className="flex-1 p-8 font-mono text-xs overflow-y-auto space-y-2 text-cyber-success/80">
                <div className="text-cyber-blue">[SYSTEM]: SENTINEL-X KERNEL INITIALIZED...</div>
                <div>[SUCCESS]: Handshake with Orbital Relay Alpha established.</div>
                <div>[WARN]: Node-7 reported high latency packet loss. Rerouting via Node-12.</div>
                <div>[INTEL]: Analyzing biometric pattern: Subject-8841. Match: 98.42%.</div>
                <div className="text-cyber-alert">[CRITICAL]: Unauthorized decryption attempt detected at Local Node.</div>
                <div className="animate-pulse">_</div>
                {/* Fill space */}
                {Array.from({length: 12}).map((_, i) => (
                  <div key={i} className="opacity-40">[{new Date().getTime() + i}]: Monitoring telemetry data... OK</div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'Configurations' && (
            <div className="animate-in fade-in duration-500 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { label: 'Neural Engine', desc: 'Adjust AI sensitivity for threat prediction.', icon: Cpu },
                { icon: Lock, label: 'Enclave Security', desc: 'Manage decentralized encryption protocols.' },
                { icon: ShieldAlert, label: 'Alert Protocols', desc: 'Configure automated counter-measures.' }
              ].map((item, i) => (
                <div key={i} className="glass-panel p-8 rounded-xl border-t-2 border-white/5 hover:border-cyber-blue transition-all group">
                   <item.icon className="text-slate-500 group-hover:text-cyber-blue mb-4 transition-colors" size={32} />
                   <h3 className="font-rajdhani text-xl font-bold text-white mb-2">{item.label}</h3>
                   <p className="text-sm text-slate-400 font-sans leading-relaxed mb-6">{item.desc}</p>
                   <button className="w-full py-2 bg-white/5 border border-white/10 rounded font-mono text-[10px] text-white uppercase hover:bg-cyber-blue/20 hover:text-cyber-blue hover:border-cyber-blue/30 transition-all">Configure</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
