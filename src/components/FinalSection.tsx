import React from 'react';
import { Shield } from 'lucide-react';
export function FinalSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-8 py-20 overflow-hidden">
      {/* Massive Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyber-blue/10 rounded-full blur-[100px] -z-10"></div>

      <div className="z-10 text-center max-w-4xl">
        <Shield className="w-20 h-20 text-cyber-blue mx-auto mb-8 animate-pulse" />

        <h2 className="font-rajdhani text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500">
            Predict.
          </span>{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-cyber-blue to-blue-800">
            Prevent.
          </span>{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-cyber-success to-emerald-800">
            Protect.
          </span>
        </h2>

        <p className="font-mono text-cyber-blue tracking-[0.3em] text-sm md:text-base mb-12 uppercase">
          Securing the Digital Frontier of India
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="px-8 py-4 bg-cyber-blue text-cyber-dark font-mono font-bold text-sm tracking-widest hover:bg-white transition-colors relative group overflow-hidden">
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform"></div>
            <span className="relative z-10">REQUEST ACCESS</span>
          </button>

          <button className="px-8 py-4 border border-cyber-blue text-cyber-blue font-mono font-bold text-sm tracking-widest hover:bg-cyber-blue/10 transition-colors">
            VIEW DOCUMENTATION
          </button>
        </div>
      </div>

      {/* Footer info */}
      <div className="absolute bottom-8 left-0 w-full px-8 flex justify-between items-end font-mono text-[10px] text-slate-500">
        <div>
          <div>SENTINEL-X v2.4.0</div>
          <div>SYSTEM STATUS: NOMINAL</div>
        </div>
        <div className="text-right">
          <div>CLASSIFIED LEVEL 4</div>
          <div>AUTHORIZED PERSONNEL ONLY</div>
        </div>
      </div>
    </section>);

}