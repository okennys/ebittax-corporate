import React from 'react';
import { BookOpen, Presentation, TerminalSquare } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';

export const Academy: React.FC = () => {
  return (
    <section id="academy" className="py-24 relative overflow-hidden bg-tech-grain border-b border-white/5">
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-white/10 pb-8">
            <FadeIn>
                <div className="flex items-center gap-2 mb-2 text-ebit-highlight">
                    <TerminalSquare className="w-4 h-4" />
                    <span className="font-mono text-xs tracking-widest uppercase">EbiTTax_Academy</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Educação Corporativa</h2>
            </FadeIn>
            <FadeIn delay={200} className="md:max-w-md">
                <p className="text-slate-300 text-sm leading-relaxed font-light">
                    Formação técnica de alto nível para times fiscais. 
                    <span className="text-ebit-primary font-medium"> Sem superficialidade.</span> Conteúdo desenhado para a realidade dos grandes ERPs.
                </p>
            </FadeIn>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            <FadeIn delay={300}>
                <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-sm hover:border-ebit-highlight/50 transition-all duration-300 group overflow-hidden hover:bg-white/10">
                    <div className="flex items-start gap-5 mb-4">
                        <div className="p-3 bg-ebit-dark/50 border border-white/10 rounded-sm text-ebit-primary group-hover:text-ebit-highlight group-hover:border-ebit-highlight/30 transition-all">
                             <Presentation className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2 text-white group-hover:text-ebit-highlight transition-colors">Treinamentos In Company</h3>
                            <p className="text-slate-400 text-sm leading-relaxed mb-6 font-light">
                                Programas customizados para as necessidades específicas do seu ERP e setor de atuação.
                            </p>
                            <div className="flex gap-2">
                                <span className="px-2 py-1 bg-ebit-dark/30 border border-white/10 rounded text-[10px] font-mono text-slate-300">PRESENCIAL</span>
                                <span className="px-2 py-1 bg-ebit-dark/30 border border-white/10 rounded text-[10px] font-mono text-slate-300">REMOTO</span>
                            </div>
                        </div>
                    </div>
                </div>
            </FadeIn>

            <FadeIn delay={400}>
                <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-sm hover:border-ebit-highlight/50 transition-all duration-300 group overflow-hidden hover:bg-white/10">
                    <div className="flex items-start gap-5 mb-4">
                        <div className="p-3 bg-ebit-dark/50 border border-white/10 rounded-sm text-ebit-primary group-hover:text-ebit-highlight group-hover:border-ebit-highlight/30 transition-all">
                            <BookOpen className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2 text-white group-hover:text-ebit-highlight transition-colors">Capacitação Contínua</h3>
                            <p className="text-slate-400 text-sm leading-relaxed mb-6 font-light">
                                Trilhas de aprendizado para analistas e gerentes. Atualização sobre SPED e legislação.
                            </p>
                            <div className="flex gap-2">
                                <span className="px-2 py-1 bg-ebit-dark/30 border border-white/10 rounded text-[10px] font-mono text-slate-300">MENTORIA</span>
                                <span className="px-2 py-1 bg-ebit-dark/30 border border-white/10 rounded text-[10px] font-mono text-slate-300">E-LEARNING</span>
                            </div>
                        </div>
                    </div>
                </div>
            </FadeIn>
        </div>
      </div>
    </section>
  );
};