import React from 'react';
import { Button } from './ui/Button';
import { FadeIn } from './ui/FadeIn';
import { ParallaxElement } from './ui/ParallaxElement';
import { Typewriter } from './ui/Typewriter';
import { ChevronRight, Terminal, Cpu } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50 pt-20">
      
      {/* Tech Background Grid */}
      <div className="absolute inset-0 bg-white bg-grid-pattern z-0"></div>
      
      {/* Parallax Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <ParallaxElement speed={0.1} className="absolute top-20 right-20 opacity-20">
             <Cpu className="w-64 h-64 text-ebit-primary" />
        </ParallaxElement>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid md:grid-cols-2 gap-12 items-center">
        
        <div className="space-y-8">
          <FadeIn delay={100}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-ebit-dark/5 backdrop-blur-sm border border-ebit-dark/10 text-ebit-dark text-xs font-mono mb-4">
              <Terminal className="w-3 h-3 text-ebit-highlight" />
              <span className="tracking-widest">SYSTEM_STATUS: ONLINE</span>
            </div>
          </FadeIn>
          
          <FadeIn delay={200}>
            <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold text-ebit-dark leading-tight tracking-tight">
              Onde fiscal, tecnologia e governança <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-ebit-primary to-ebit-support relative">
                <Typewriter text="protegem o EBITDA." delay={80} startDelay={500} />
              </span>
            </h1>
          </FadeIn>

          <FadeIn delay={1200}>
            <p className="text-lg text-slate-600 leading-relaxed font-light">
              A EBITAX integra operação fiscal, estratégia tributária e automação para entregar previsibilidade, 
              conformidade e inteligência executiva.
            </p>
            <p className="text-base text-ebit-dark font-medium mt-4 border-l-2 border-ebit-highlight pl-4">
              Operamos nos principais ecossistemas corporativos conectando ERP, tecnologia fiscal e dados para transformar compliance em inteligência de gestão.
            </p>
          </FadeIn>

          <FadeIn delay={1400}>
            <div className="flex flex-wrap gap-2 mb-8">
                {["Outsourcing Fiscal", "BPO Folha", "Recuperação de Tributos", "Estudo Fiscal", "NF-e & Obrigações", "IA & Automação"].map((badge, idx) => (
                    <span key={idx} className="px-3 py-1 bg-ebit-dark/5 border border-ebit-dark/10 rounded-full text-xs font-bold text-ebit-dark/70">
                        {badge}
                    </span>
                ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" onClick={() => document.getElementById('servicos')?.scrollIntoView({behavior: 'smooth'})}>
                Conhecer Serviços
              </Button>
              <Button variant="outline" className="group bg-white/50 backdrop-blur-sm font-mono text-xs" onClick={() => document.getElementById('tecnologia')?.scrollIntoView({behavior: 'smooth'})}>
                // Ver Tecnologia
                <ChevronRight className="inline-block ml-1 w-4 h-4 text-ebit-highlight group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </FadeIn>
        </div>

        {/* Visual Element / Graphic */}
        <div className="hidden md:block relative h-[600px] w-full flex items-center justify-center">
             <ParallaxElement speed={-0.05} className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full max-w-md">
                    {/* Decorative abstract graphic */}
                    <div className="absolute -inset-4 bg-gradient-to-r from-ebit-dark to-ebit-primary rounded-lg opacity-20 blur-2xl"></div>
                    
                    <div className="relative bg-white/90 backdrop-blur-xl p-8 rounded-sm shadow-2xl border border-white/20 z-10">
                        <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
                            <div className="flex gap-2">
                                <div className="w-2 h-2 rounded-full bg-red-400"></div>
                                <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                                <div className="w-2 h-2 rounded-full bg-green-400"></div>
                            </div>
                            <div className="font-mono text-xs text-slate-400">ebitax_dashboard.exe</div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <div className="h-2 w-20 bg-ebit-dark/80 rounded-sm"></div>
                                <div className="h-24 bg-slate-50 rounded-sm border border-slate-200 relative overflow-hidden group">
                                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-ebit-primary/10 to-transparent animate-scan"></div>
                                  <div className="absolute bottom-2 left-2 right-2 h-16 bg-ebit-primary/5 rounded flex items-end justify-around pb-2">
                                     <div className="w-2 h-8 bg-ebit-primary/40 rounded-sm"></div>
                                     <div className="w-2 h-12 bg-ebit-primary/60 rounded-sm"></div>
                                     <div className="w-2 h-10 bg-ebit-primary/50 rounded-sm"></div>
                                     <div className="w-2 h-14 bg-ebit-primary rounded-sm"></div>
                                  </div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="h-2 w-16 bg-ebit-highlight rounded-sm"></div>
                                <div className="h-24 bg-slate-50 rounded-sm border border-slate-200 relative overflow-hidden group flex items-center justify-center">
                                   <div className="w-16 h-16 rounded-full border-4 border-slate-100 border-t-ebit-highlight animate-spin" style={{animationDuration: '3s'}}></div>
                                   <div className="absolute text-xs font-bold text-ebit-dark">98%</div>
                                </div>
                            </div>
                            
                            {/* Code snippet visualization */}
                            <div className="col-span-2 mt-4 bg-slate-900 rounded-sm p-3 font-mono text-[10px] leading-tight text-slate-400">
                                <div className="text-ebit-highlight">Analyzing tax_events...</div>
                                <div className="pl-2 text-green-400">✓ NF-e Processed</div>
                                <div className="pl-2 text-green-400">✓ SPED Validated</div>
                                <div className="pl-2 text-white">> EBITDA Protection: Active</div>
                            </div>
                        </div>
                    </div>

                    {/* Floating elements behind */}
                    <ParallaxElement speed={-0.1} className="absolute -top-10 -right-10 z-0">
                        <div className="w-32 h-32 bg-ebit-dark rounded-sm shadow-xl opacity-90 backdrop-blur-md flex flex-col items-center justify-center border border-ebit-highlight/30">
                            <div className="text-white font-mono text-[10px] mt-2 text-center">
                                <span className="block text-xl mb-1 text-ebit-highlight font-bold">Risk</span>
                                <span className="text-red-400 line-through opacity-50">High</span>
                                <span className="block text-green-400 font-bold">Low</span>
                            </div>
                        </div>
                    </ParallaxElement>
                </div>
             </ParallaxElement>
        </div>

      </div>
    </section>
  );
};