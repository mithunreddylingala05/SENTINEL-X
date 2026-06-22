import { Link } from 'react-router-dom';
import { ShieldAlert, Activity, Network } from 'lucide-react';
export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-start px-8 md:px-24 pt-20 overflow-hidden">
      {/* Top Left Status */}
      <div className="absolute top-8 left-8 flex items-center gap-3">
        <div className="w-3 h-3 rounded-full bg-cyber-alert animate-blink shadow-[0_0_10px_#ff003c]"></div>
        <span className="font-mono text-cyber-alert tracking-widest text-sm">
          SYSTEM ACTIVE // CLASSIFIED
        </span>
      </div>

      {/* Top Right Coordinates */}
      <div className="absolute top-8 right-8 text-right hidden md:block">
        <div className="font-mono text-cyber-accent text-xs opacity-70">
          LAT: 20.5937° N
        </div>
        <div className="font-mono text-cyber-accent text-xs opacity-70">
          LNG: 78.9629° E
        </div>
        <div className="font-mono text-cyber-blue text-xs mt-1">
          GRID: SECURE
        </div>
      </div>

      <div className="max-w-4xl z-10">
        <h2 className="font-mono text-cyber-blue tracking-[0.3em] text-sm md:text-base mb-4 uppercase">
          National Threat Grid Online
        </h2>

        <h1 className="font-rajdhani text-6xl md:text-8xl font-bold text-white leading-none mb-6 glitch-wrapper">
          <span className="glitch-text text-glow" data-text="SENTINEL-X">
            SENTINEL-X
          </span>
        </h1>

        <p className="font-sans text-lg md:text-xl text-slate-300 max-w-2xl mb-8 border-l-2 border-cyber-accent pl-6 bg-gradient-to-r from-cyber-accent/10 to-transparent py-2">
          Digital Public Safety Intelligence Platform. Detecting digital arrest
          scams, counterfeit currency circulation, and geospatial cybercrime
          threats across India in real-time.
        </p>

        <div className="flex gap-4 mb-12">
          <Link 
            to="/dashboard" 
            className="px-8 py-4 bg-cyber-blue text-cyber-dark font-rajdhani font-bold rounded-lg shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(0,240,255,0.6)] hover:scale-105 transition-all text-sm uppercase tracking-widest flex items-center gap-3"
          >
            Launch Command Center
            <Activity className="w-4 h-4" />
          </Link>
          <Link 
            to="/trace" 
            className="px-8 py-4 border border-cyber-blue/30 text-cyber-blue font-rajdhani font-bold rounded-lg hover:bg-cyber-blue/10 transition-all text-sm uppercase tracking-widest"
          >
            Deep Trace AI
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 rounded-lg border-l-4 border-l-cyber-alert relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-cyber-alert/10 rounded-bl-full -z-10 transition-transform group-hover:scale-150"></div>
            <ShieldAlert className="text-cyber-alert w-8 h-8 mb-4" />
            <div className="font-mono text-3xl text-white mb-1">1.14M+</div>
            <div className="font-sans text-xs text-slate-400 uppercase tracking-wider">
              Cybercrime Complaints
            </div>
          </div>

          <div className="glass-panel p-6 rounded-lg border-l-4 border-l-cyber-success relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-cyber-success/10 rounded-bl-full -z-10 transition-transform group-hover:scale-150"></div>
            <Activity className="text-cyber-success w-8 h-8 mb-4" />
            <div className="font-mono text-3xl text-white mb-1">₹1776 Cr</div>
            <div className="font-sans text-xs text-slate-400 uppercase tracking-wider">
              Fraud Prevented
            </div>
          </div>

          <div className="glass-panel p-6 rounded-lg border-l-4 border-l-cyber-blue relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-cyber-blue/10 rounded-bl-full -z-10 transition-transform group-hover:scale-150"></div>
            <Network className="text-cyber-blue w-8 h-8 mb-4" />
            <div className="font-mono text-3xl text-white mb-1">50K+</div>
            <div className="font-sans text-xs text-slate-400 uppercase tracking-wider">
              Scam Networks Mapped
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-50 animate-bounce">
        <span className="font-mono text-[10px] tracking-widest text-cyber-accent mb-2">
          INITIALIZE SCAN
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-cyber-accent to-transparent"></div>
      </div>
    </section>);

}