import React from 'react';
import { FadeIn } from './ui/FadeIn';

export const Ecosystem: React.FC = () => {
  const logos = [
    "SAP", "Oracle", "TOTVS", "Klippa", "Thomson Reuters", "Synchro"
  ];

  return (
    <section id="ecossistema" className="py-20 bg-ebit-dark relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
            <FadeIn>
                <h2 className="text-2xl font-bold text-white">Ecossistema de Soluções</h2>
                <p className="text-slate-400 text-sm mt-2 max-w-2xl mx-auto">
                    Atuamos nos principais domínios corporativos conectando ERP, tecnologia fiscal, automação e dados.
                </p>
            </FadeIn>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6 opacity-80">
            {logos.map((logo, index) => (
                <FadeIn key={index} delay={index * 50}>
                    <div className="px-8 py-4 bg-white rounded-lg shadow-lg flex items-center justify-center min-w-[140px]">
                        <span className="font-bold text-ebit-dark text-lg">{logo}</span>
                    </div>
                </FadeIn>
            ))}
        </div>
      </div>
    </section>
  );
};