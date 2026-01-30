import React from 'react';
import { Layers, Zap, FileText } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';

export const Solutions: React.FC = () => {
  return (
    <section id="solucoes" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-ebit-dark mt-2">Soluções EBITAX</h2>
            <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
                Soluções próprias e integradas que conectam ERP, tecnologia fiscal, automação e dados.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            <FadeIn delay={100}>
              <div className="bg-slate-50 p-8 rounded-lg shadow-sm border border-slate-100 hover:border-ebit-dark transition-all duration-300 h-full">
                <Layers className="w-8 h-8 text-ebit-dark mb-4" />
                <h3 className="text-xl font-bold text-ebit-dark mb-3">Operação Fiscal & Outsourcing</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    Modelo operacional maduro com governança, SLAs, indicadores e integração ao ERP.
                </p>
                <div className="text-xs font-bold text-ebit-primary uppercase">Solução Própria</div>
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              <div className="bg-slate-50 p-8 rounded-lg shadow-sm border border-slate-100 hover:border-ebit-dark transition-all duration-300 h-full">
                <Zap className="w-8 h-8 text-ebit-dark mb-4" />
                <h3 className="text-xl font-bold text-ebit-dark mb-3">Automação Fiscal com IA</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    Plataforma inteligente para documentos, fluxos fiscais e validações. Reduz esforço manual.
                </p>
                <div className="text-xs font-bold text-ebit-primary uppercase">IA + Workflow</div>
              </div>
            </FadeIn>

            <FadeIn delay={300}>
              <div className="bg-slate-50 p-8 rounded-lg shadow-sm border border-slate-100 hover:border-ebit-dark transition-all duration-300 h-full">
                <FileText className="w-8 h-8 text-ebit-dark mb-4" />
                <h3 className="text-xl font-bold text-ebit-dark mb-3">NF-e & Obrigações Fiscais</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    Solução integrada para gestão de documentos fiscais eletrônicos e entrega de obrigações.
                </p>
                <div className="text-xs font-bold text-ebit-primary uppercase">Compliance Unificado</div>
              </div>
            </FadeIn>
        </div>
      </div>
    </section>
  );
};