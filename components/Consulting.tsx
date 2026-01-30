import React from 'react';
import { Compass, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';

export const Consulting: React.FC = () => {
  return (
    <section id="consulting" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <FadeIn>
            <span className="text-ebit-dark font-bold tracking-widest uppercase text-xs opacity-60">Consultoria Estratégica</span>
            <h2 className="text-3xl md:text-4xl font-bold text-ebit-dark mt-2">Inteligência para Decisão</h2>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            <FadeIn delay={100} className="h-full">
                <div className="bg-white p-8 rounded-sm shadow-sm border-t-4 border-ebit-dark hover:border-ebit-highlight transition-all duration-300 group h-full flex flex-col hover:shadow-premium">
                    <Compass className="w-10 h-10 text-ebit-dark group-hover:text-ebit-highlight transition-colors mb-6" />
                    <h3 className="text-xl font-bold text-ebit-dark mb-4">Reforma Tributária</h3>
                    <p className="text-slate-600 text-sm flex-grow">
                        Diagnóstico de impactos da Reforma Tributária no seu modelo de negócios e na parametrização do seu ERP.
                    </p>
                </div>
            </FadeIn>

            <FadeIn delay={200} className="h-full">
                <div className="bg-white p-8 rounded-sm shadow-sm border-t-4 border-ebit-dark hover:border-ebit-highlight transition-all duration-300 group h-full flex flex-col hover:shadow-premium">
                    <AlertTriangle className="w-10 h-10 text-ebit-dark group-hover:text-ebit-highlight transition-colors mb-6" />
                    <h3 className="text-xl font-bold text-ebit-dark mb-4">Gargalos Fiscais</h3>
                    <p className="text-slate-600 text-sm flex-grow">
                        Identificação e correção de ineficiências em processos de apuração. Redução de retrabalho e riscos de autuação.
                    </p>
                </div>
            </FadeIn>

            <FadeIn delay={300} className="h-full">
                <div className="bg-white p-8 rounded-sm shadow-sm border-t-4 border-ebit-dark hover:border-ebit-highlight transition-all duration-300 group h-full flex flex-col hover:shadow-premium">
                    <CheckCircle2 className="w-10 h-10 text-ebit-dark group-hover:text-ebit-highlight transition-colors mb-6" />
                    <h3 className="text-xl font-bold text-ebit-dark mb-4">Regularização de Malhas</h3>
                    <p className="text-slate-600 text-sm flex-grow">
                        Atuação técnica cirúrgica para regularização de pendências fiscais e atendimento a notificações.
                    </p>
                </div>
            </FadeIn>
        </div>
      </div>
    </section>
  );
};