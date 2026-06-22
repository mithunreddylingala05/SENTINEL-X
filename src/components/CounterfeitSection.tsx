import React from 'react';
import { Link } from 'react-router-dom';
import { Scan, Eye, Cpu, ShieldCheck } from 'lucide-react';
export function CounterfeitSection() {
  return (
    <section className="relative min-h-screen flex items-center px-8 md:px-24 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 w-full max-w-7xl mx-auto">
        {/* Left Content */}
        <div className="flex flex-col justify-center z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-[2px] bg-cyber-warning"></div>
            <span className="font-mono text-cyber-warning tracking-widest text-sm uppercase">
              Module 03
            </span>
          </div>

          <h2 className="font-rajdhani text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Counterfeit Currency <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-warning to-orange-400">
              AI Scanner
            </span>
          </h2>

          <p className="font-sans text-slate-300 mb-8 text-lg leading-relaxed">
            Computer vision models trained on microscopic security features of
            the Indian Rupee. Instantly verifies micro-lettering, optically
            variable ink, and latent images via high-res scans.
          </p>

          <ul className="space-y-3 font-mono text-sm text-slate-300">
            <li className="flex items-center gap-3">
              <ShieldCheck className="text-cyber-success w-4 h-4" />
              <span>Intaglio Printing Verification</span>
            </li>
            <li className="flex items-center gap-3">
              <ShieldCheck className="text-cyber-success w-4 h-4" />
              <span>Security Thread Alignment Check</span>
            </li>
            <li className="flex items-center gap-3">
              <ShieldCheck className="text-cyber-success w-4 h-4" />
              <span>Watermark Density Analysis</span>
            </li>
          </ul>

          <div className="mt-10">
            <Link 
              to="/dashboard" 
              className="px-8 py-3 bg-cyber-warning text-cyber-dark font-rajdhani font-bold rounded hover:bg-cyber-warning/80 transition-all text-sm uppercase tracking-widest inline-flex items-center gap-2"
            >
               Initialize AI Scan <Scan size={16} />
            </Link>
          </div>
        </div>

        {/* Right Visual - Scanning UI */}
        <div className="relative flex items-center justify-center z-10">
          <div className="glass-panel p-2 rounded-xl border border-cyber-warning/30 w-full max-w-lg relative overflow-hidden">
            {/* The "Note" */}
            <div className="relative w-full aspect-[2/1] bg-slate-800 rounded-lg overflow-hidden border border-slate-700">
              {/* Fake Note Details */}
              <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgwem0yMCAyMGMtNS41IDAtMTAgNC41LTEwIDEwczQuNSAxMCAxMCAxMCAxMC00LjUgMTAtMTAtNC41LTEwLTEwLTEweiIgZmlsbD0iI2ZmZiIvPjwvc3ZnPg==')]"></div>
              <div className="absolute top-4 right-4 font-mono text-xl text-slate-500">
                ₹500
              </div>
              <div className="absolute bottom-4 left-4 font-mono text-xs text-slate-500">
                RESERVE BANK OF INDIA
              </div>

              {/* Scanning Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-cyber-warning shadow-[0_0_15px_#facc15] animate-[scan_3s_ease-in-out_infinite]"></div>

              {/* Scan Overlay Area */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-warning/10 to-transparent animate-[scan_3s_ease-in-out_infinite]"></div>

              {/* Analysis Points */}
              <div className="absolute top-[30%] left-[20%] w-8 h-8 border border-cyber-warning rounded-full flex items-center justify-center animate-pulse">
                <div className="w-1 h-1 bg-cyber-warning rounded-full"></div>
              </div>
              <div className="absolute bottom-[40%] right-[30%] w-12 h-12 border border-cyber-success rounded-full flex items-center justify-center">
                <div className="w-1 h-1 bg-cyber-success rounded-full"></div>
              </div>
            </div>

            {/* Status Bar */}
            <div className="mt-4 flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <Scan className="text-cyber-warning w-4 h-4 animate-spin-slow" />
                <span className="font-mono text-xs text-cyber-warning">
                  ANALYZING MICRO-OPTICS...
                </span>
              </div>
              <div className="font-mono text-xs text-slate-400">
                MATCH: 99.8%
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}