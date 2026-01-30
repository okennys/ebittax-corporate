import React from 'react';
import { FadeIn } from './ui/FadeIn';

export const About: React.FC = () => {
  return (
    <section id="sobre" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
            <FadeIn>
                <h2 className="text-3xl font-bold text-ebit-dark mb-6">A EbiTTax</h2>
                <div className="w-12 h-1 bg-gradient-to-r from-ebit-dark to-ebit-highlight mb-8"></div>
            </FadeIn>
            <FadeIn delay={200}>
                <p className="text-lg text-ebit-dark/80 leading-relaxed mb-6 font-medium">
                    Nascemos da convergência. Não somos apenas uma consultoria tributária, nem apenas uma fábrica de software.
                </p>
                <p className="text-slate-600 leading-relaxed mb-6">
                    A EbiTTax é a parceira de confiança para CFOs e Heads Fiscais que buscam governança real. 
                    Unimos a profundidade técnica da legislação brasileira com a capacidade de execução tecnológica nos principais ERPs do mercado.
                </p>
                <p className="text-slate-600 leading-relaxed">
                    Nossa missão é proteger o resultado das empresas através de compliance inteligente e processos escaláveis.
                </p>
            </FadeIn>
        </div>
        <div className="relative">
             <FadeIn delay={400} direction="right">
                <div className="aspect-square md:aspect-[4/3] rounded-lg bg-ebit-dark overflow-hidden relative shadow-2xl group">
                    {/* Abstract tech representation */}
                    <div className="absolute inset-0 bg-gradient-to-br from-ebit-dark via-ebit-primary/10 to-ebit-dark"></div>
                    
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 border border-white/5 rounded-full transition-all duration-700 group-hover:scale-105 group-hover:border-ebit-highlight/20"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1/2 h-1/2 border border-ebit-highlight/10 rounded-full transition-all duration-700 group-hover:scale-90 group-hover:border-ebit-highlight/40"></div>
                    
                    <div className="absolute bottom-10 right-10">
                        <div className="bg-white/10 backdrop-blur-md p-6 rounded border-l-4 border-ebit-highlight shadow-lg">
                            <p className="text-white font-bold text-2xl">+15 Anos</p>
                            <p className="text-slate-300 text-sm uppercase tracking-wider">De Expertise Combinada</p>
                        </div>
                    </div>
                </div>
             </FadeIn>
        </div>
      </div>
    </section>
  );
};