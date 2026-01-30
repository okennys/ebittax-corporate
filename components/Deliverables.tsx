import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { FileCheck, ShieldCheck, BarChart3 } from 'lucide-react';

export const Deliverables: React.FC = () => {
  return (
    <section id="entregaveis" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-ebit-dark mt-2">Entregáveis & Governança</h2>
            <p className="max-w-2xl mx-auto mt-4 text-slate-600">
                Padronização para dar previsibilidade à operação e transparência para CFO, auditoria e compliance.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            <FadeIn delay={100} className="h-full">
                <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-100 hover:border-ebit-dark transition-all duration-300 group h-full hover:shadow-xl">
                    <BarChart3 className="w-10 h-10 text-ebit-dark mb-6" />
                    <h3 className="text-xl font-bold text-ebit-dark mb-4">Entregáveis Executivos</h3>
                    <ul className="space-y-2 text-sm text-slate-600 mb-6">
                        <li>• Matriz de risco e plano de ação</li>
                        <li>• Roadmap de mudanças regulatórias</li>
                        <li>• Relatórios executivos com indicadores</li>
                    </ul>
                    <div className="pt-4 border-t border-slate-100 text-xs text-slate-400 font-medium">
                        Material objetivo: impacto e próximo passo.
                    </div>
                </div>
            </FadeIn>

            <FadeIn delay={200} className="h-full">
                <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-100 hover:border-ebit-dark transition-all duration-300 group h-full hover:shadow-xl">
                    <FileCheck className="w-10 h-10 text-ebit-dark mb-6" />
                    <h3 className="text-xl font-bold text-ebit-dark mb-4">Operação com Evidências</h3>
                    <ul className="space-y-2 text-sm text-slate-600 mb-6">
                        <li>• Checklist por rotina e trilha</li>
                        <li>• SLA, KPIs e gestão de exceções</li>
                        <li>• Reconciliações e qualidade de dados</li>
                    </ul>
                    <div className="pt-4 border-t border-slate-100 text-xs text-slate-400 font-medium">
                        Menos retrabalho e dependência de pessoas.
                    </div>
                </div>
            </FadeIn>

            <FadeIn delay={300} className="h-full">
                <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-100 hover:border-ebit-dark transition-all duration-300 group h-full hover:shadow-xl">
                    <ShieldCheck className="w-10 h-10 text-ebit-dark mb-6" />
                    <h3 className="text-xl font-bold text-ebit-dark mb-4">Governança de Dados</h3>
                    <ul className="space-y-2 text-sm text-slate-600 mb-6">
                        <li>• Políticas de cadastros (RACI)</li>
                        <li>• Controles para consistência fiscal</li>
                        <li>• Base preparada para transições</li>
                    </ul>
                    <div className="pt-4 border-t border-slate-100 text-xs text-slate-400 font-medium">
                        Dados consistentes sustentam compliance.
                    </div>
                </div>
            </FadeIn>
        </div>
      </div>
    </section>
  );
};