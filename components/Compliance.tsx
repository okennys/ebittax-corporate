import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { Search, Shield, Lock } from 'lucide-react';

export const Compliance: React.FC = () => {
  return (
    <section id="compliance" className="py-24 bg-tech-grain relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">Compliance & Integridade</h2>
            <p className="max-w-3xl mt-4 text-slate-300 font-light">
                Compliance moderno vai além da obrigação legal. Atuamos de forma preventiva, conectando dados e tecnologia para reduzir risco de fraude.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            <FadeIn delay={100}>
                <div className="bg-ebit-darker/50 border border-white/10 p-8 rounded hover:border-ebit-highlight/50 transition-all group">
                    <Shield className="w-8 h-8 text-ebit-highlight mb-4" />
                    <h3 className="text-white font-bold text-lg mb-2">Prevenção a Fraudes</h3>
                    <p className="text-slate-400 text-sm mb-4">Abordagem preventiva baseada em dados para identificar riscos antes que se tornem perdas.</p>
                    <ul className="text-xs text-slate-500 space-y-1 font-mono">
                        <li>> Detecção de padrões atípicos</li>
                        <li>> Validação de fornecedores</li>
                    </ul>
                </div>
            </FadeIn>
            <FadeIn delay={200}>
                <div className="bg-ebit-darker/50 border border-white/10 p-8 rounded hover:border-ebit-highlight/50 transition-all group">
                    <Search className="w-8 h-8 text-ebit-highlight mb-4" />
                    <h3 className="text-white font-bold text-lg mb-2">EBITAX Background Check</h3>
                    <p className="text-slate-400 text-sm mb-4">Enriquecimento cadastral e verificações para apoiar áreas de Compliance e Fiscal.</p>
                     <ul className="text-xs text-slate-500 space-y-1 font-mono">
                        <li>> Validação cadastral</li>
                        <li>> Análise de risco de terceiros</li>
                    </ul>
                </div>
            </FadeIn>
             <FadeIn delay={300}>
                <div className="bg-ebit-darker/50 border border-white/10 p-8 rounded hover:border-ebit-highlight/50 transition-all group">
                    <Lock className="w-8 h-8 text-ebit-highlight mb-4" />
                    <h3 className="text-white font-bold text-lg mb-2">Governança & Controles</h3>
                    <p className="text-slate-400 text-sm mb-4">Estruturação de evidências para sustentar auditoria e governança corporativa.</p>
                     <ul className="text-xs text-slate-500 space-y-1 font-mono">
                        <li>> Trilha de auditoria</li>
                        <li>> Indicadores de qualidade</li>
                    </ul>
                </div>
            </FadeIn>
        </div>
      </div>
    </section>
  );
};