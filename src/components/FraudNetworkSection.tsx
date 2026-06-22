import React from 'react';
import { Link } from 'react-router-dom';
import { Share2, Users, Database, Zap } from 'lucide-react';
export function FraudNetworkSection() {
  return (
    <section className="relative min-h-screen flex items-center px-8 md:px-24 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 w-full max-w-7xl mx-auto">
        {/* Left Visual - Network Graph Simulation */}
        <div className="relative flex items-center justify-center z-10 order-2 lg:order-1 h-[400px] lg:h-auto">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.1)_0%,transparent_70%)]"></div>

          {/* Central Node */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-cyber-dark border-2 border-cyber-blue flex items-center justify-center z-20 shadow-[0_0_30px_rgba(0,240,255,0.3)]">
            <Database className="text-cyber-blue w-8 h-8" />
            <div className="absolute -bottom-6 font-mono text-[10px] text-cyber-blue whitespace-nowrap">
              SYNDICATE CORE
            </div>
          </div>

          {/* Connected Nodes */}
          {[
          {
            top: '20%',
            left: '20%',
            delay: '0s',
            label: 'MULE A'
          },
          {
            top: '15%',
            left: '70%',
            delay: '0.5s',
            label: 'MULE B'
          },
          {
            top: '80%',
            left: '30%',
            delay: '1s',
            label: 'CRYPTO MIXER'
          },
          {
            top: '70%',
            left: '80%',
            delay: '1.5s',
            label: 'SHELL CORP'
          },
          {
            top: '50%',
            left: '10%',
            delay: '2s',
            label: 'DROP ACC'
          }].
          map((node, i) =>
          <div
            key={i}
            className="absolute"
            style={{
              top: node.top,
              left: node.left
            }}>
            
              <div className="relative">
                {/* Connection Line (CSS hack for visual) */}
                <svg
                className="absolute top-1/2 left-1/2 overflow-visible pointer-events-none -z-10"
                style={{
                  width: 0,
                  height: 0
                }}>
                
                  <line
                  x1="0"
                  y1="0"
                  x2="calc(50vw - 100%)"
                  y2="calc(50vh - 100%)"
                  stroke="rgba(34,211,238,0.2)"
                  strokeWidth="1" />
                
                </svg>

                <div className="w-10 h-10 rounded-full bg-cyber-dark border border-cyber-accent flex items-center justify-center relative group">
                  <Users className="text-cyber-accent w-4 h-4" />
                  <div
                  className="absolute inset-0 rounded-full border border-cyber-accent animate-ping opacity-20"
                  style={{
                    animationDelay: node.delay
                  }}>
                </div>
                  <div className="absolute -bottom-5 font-mono text-[9px] text-slate-400 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                    {node.label}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Floating Data Packets */}
          <div className="absolute top-1/3 left-1/3 w-2 h-2 bg-cyber-success rounded-full shadow-[0_0_10px_#00ff66] animate-pulse"></div>
          <div
            className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-cyber-alert rounded-full shadow-[0_0_10px_#ff003c] animate-pulse"
            style={{
              animationDelay: '0.5s'
            }}>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex flex-col justify-center z-10 order-1 lg:order-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-[2px] bg-cyber-blue"></div>
            <span className="font-mono text-cyber-blue tracking-widest text-sm uppercase">
              Module 02
            </span>
          </div>

          <h2 className="font-rajdhani text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Fraud Network <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-purple-500">
              Intelligence Graph
            </span>
          </h2>

          <p className="font-sans text-slate-300 mb-8 text-lg leading-relaxed">
            Uncover hidden connections between seemingly unrelated financial
            crimes. Our graph database maps mule accounts, crypto tumblers, and
            shell corporations to identify the syndicate core.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="glass-panel p-5 rounded-lg border-t-2 border-cyber-blue">
              <Share2 className="text-cyber-blue w-6 h-6 mb-3" />
              <div className="font-mono text-2xl text-white mb-1">12.4M</div>
              <div className="font-mono text-[10px] text-slate-400 uppercase">
                Nodes Analyzed
              </div>
            </div>
            <div className="glass-panel p-5 rounded-lg border-t-2 border-purple-500">
              <Zap className="text-purple-500 w-6 h-6 mb-3" />
              <div className="font-mono text-2xl text-white mb-1">
                &lt; 50ms
              </div>
              <div className="font-mono text-[10px] text-slate-400 uppercase">
                Query Latency
              </div>
            </div>
          </div>

          <Link 
            to="/dashboard" 
            className="w-full py-4 border border-purple-500/30 text-purple-400 font-rajdhani font-bold rounded-lg hover:bg-purple-500/10 transition-all text-sm uppercase tracking-widest text-center shadow-[0_0_15px_rgba(168,85,247,0.1)]"
          >
            Explore Network Graph
          </Link>
        </div>
      </div>
    </section>);

}