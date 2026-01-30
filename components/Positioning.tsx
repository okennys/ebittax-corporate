import React from 'react';
import { FadeIn } from './ui/FadeIn';

export const Positioning: React.FC = () => {
  return (
    <section
      id="fiscal"
      className="py-24 relative overflow-hidden bg-tech-grain border-y border-white/5"
    >
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <FadeIn>
          <div className="inline-block mb-6 px-3 py-1 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm">
            <span className="text-ebit-highlight font-mono text-xs tracking-widest uppercase">
              STRATEGY_LAYER
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-8 leading-tight text-white tracking-tight">
            Fiscal & Tributário
          </h2>
        </FadeIn>

        <FadeIn delay={200}>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-light max-w-3xl mx-auto opacity-90 mb-12">
            Operação e estratégia tributária com execução segura: reduzir risco,
            melhorar margem e preparar a organização para mudanças (incluindo
            Reforma Tributária) com governança de dados e processos.
          </p>
        </FadeIn>

        <FadeIn delay={400}>
          <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-lg text-left shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-ebit-highlight rounded-sm"></span>
              Escopo Integrado: Um Time, Um Plano
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex gap-3">
                  <span className="text-ebit-highlight font-bold font-mono">
                    01.
                  </span>
                  <div>
                    <strong className="text-white block">
                      Assessment Fiscal
                    </strong>
                    <span className="text-slate-400 text-sm">
                      Revisão de processos, cadastros, regras e parametrizações
                      no ERP.
                    </span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-ebit-highlight font-bold font-mono">
                    02.
                  </span>
                  <div>
                    <strong className="text-white block">
                      Riscos e Oportunidades
                    </strong>
                    <span className="text-slate-400 text-sm">
                      Priorização por impacto x esforço (inclui
                      créditos/recuperação quando aplicável).
                    </span>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <span className="text-ebit-highlight font-bold font-mono">
                    03.
                  </span>
                  <div>
                    <strong className="text-white block">
                      Conciliações e Cruzamentos
                    </strong>
                    <span className="text-slate-400 text-sm">
                      SPED, notas, apurações e bases para reduzir
                      inconsistências.
                    </span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-ebit-highlight font-bold font-mono">
                    04.
                  </span>
                  <div>
                    <strong className="text-white block">
                      Reforma Tributária
                    </strong>
                    <span className="text-slate-400 text-sm">
                      Governança de dados cadastrais + classificação +
                      controles.
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10 text-center text-sm font-mono text-ebit-primary">
              &gt; JORNADA ÚNICA: DIAGNÓSTICO → EXECUÇÃO → SUSTENTAÇÃO
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
