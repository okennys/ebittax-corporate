import React from 'react';
import { FileSpreadsheet, Users, Wallet } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';

export const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-ebit-dark mt-2">Serviços</h2>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="max-w-3xl mx-auto mt-6 text-slate-600 leading-relaxed">
                Assumimos operações críticas com método, SLAs e indicadores claros. 
                Reduzimos risco fiscal, trabalhista e operacional por meio de governança e tecnologia.
                Do fiscal à folha, entregamos previsibilidade, conformidade e controle com menos ruído operacional.
                Mais foco estratégico para o C-level.
            </p>
          </FadeIn>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          <FadeIn delay={0}>
            <div className="p-8 rounded-2xl bg-slate-50 hover:shadow-lg transition-all duration-300 border border-slate-100 hover:border-ebit-primary/20 group h-full">
              <div className="mb-6 w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm group-hover:bg-ebit-primary group-hover:text-white transition-colors">
                <FileSpreadsheet className="w-6 h-6 text-ebit-dark group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-ebit-dark mb-4">Outsourcing Fiscal</h3>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                Execução ponta a ponta com processos padronizados, governança e evidências para auditoria, compliance fiscal e trabalhista.
              </p>
              <ul className="space-y-3 text-sm text-slate-500">
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 mt-1.5 bg-ebit-highlight rounded-full shrink-0"></span>Apuração de tributos e obrigações</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 mt-1.5 bg-ebit-highlight rounded-full shrink-0"></span>Monitoramento de malha fiscal</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 mt-1.5 bg-ebit-highlight rounded-full shrink-0"></span>Calendários integrados, SLAs e KPIs</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 mt-1.5 bg-ebit-highlight rounded-full shrink-0"></span>Operação integrada ao ERP</li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div className="p-8 rounded-2xl bg-slate-50 hover:shadow-lg transition-all duration-300 border border-slate-100 hover:border-ebit-primary/20 group h-full">
              <div className="mb-6 w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm group-hover:bg-ebit-primary group-hover:text-white transition-colors">
                <Users className="w-6 h-6 text-ebit-dark group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-ebit-dark mb-4">Outsourcing de Folha</h3>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                Operação de folha (Payroll) com foco em compliance, consistência cadastral e governança de dados.
              </p>
              <ul className="space-y-3 text-sm text-slate-500">
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 mt-1.5 bg-ebit-highlight rounded-full shrink-0"></span>Rotinas de folha, encargos e eSocial</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 mt-1.5 bg-ebit-highlight rounded-full shrink-0"></span>Controles de elegibilidade e auditoria</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 mt-1.5 bg-ebit-highlight rounded-full shrink-0"></span>Integração com RH e financeiro</li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="p-8 rounded-2xl bg-slate-50 hover:shadow-lg transition-all duration-300 border border-slate-100 hover:border-ebit-primary/20 group h-full">
              <div className="mb-6 w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm group-hover:bg-ebit-primary group-hover:text-white transition-colors">
                <Wallet className="w-6 h-6 text-ebit-dark group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-ebit-dark mb-4">Recuperação de Tributos</h3>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                Identificação e tratamento de créditos com metodologia, documentação e rastreabilidade.
              </p>
              <ul className="space-y-3 text-sm text-slate-500">
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 mt-1.5 bg-ebit-highlight rounded-full shrink-0"></span>Mapeamento de oportunidades</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 mt-1.5 bg-ebit-highlight rounded-full shrink-0"></span>Revisão de bases e parametrizações</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 mt-1.5 bg-ebit-highlight rounded-full shrink-0"></span>Plano de captura e sustentação</li>
              </ul>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
};