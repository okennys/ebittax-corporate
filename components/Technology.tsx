import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { ArrowRight, Database, FileCode, Cpu, ShieldAlert } from 'lucide-react';

export const Technology: React.FC = () => {
  return (
    <section id="tecnologia" className="py-24 bg-tech-grain relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">Tecnologia Fiscal & Automação (IA)</h2>
            <p className="max-w-3xl mx-auto mt-4 text-slate-300 font-light">
                Arquitetura EBITAX em 4 domínios integrados: o fiscal deixa de ser “obrigação” e vira camada de gestão com evidências.
            </p>
          </FadeIn>
        </div>

        {/* Architecture Diagram Visualization */}
        <FadeIn delay={200}>
            <div className="bg-white rounded-xl p-8 shadow-2xl border border-slate-200 mb-16 overflow-x-auto">
                <div className="min-w-[800px] flex justify-between items-stretch gap-4">
                    
                    {/* Block 1 */}
                    <div className="flex-1 bg-gradient-to-b from-white to-slate-50 border border-slate-200 rounded-lg p-6 flex flex-col items-center text-center hover:border-ebit-primary transition-colors">
                        <Database className="w-8 h-8 text-ebit-dark mb-3" />
                        <h4 className="font-bold text-ebit-dark">ERP</h4>
                        <span className="text-xs text-slate-500 mb-2">Origem dos dados</span>
                        <div className="mt-auto pt-2 border-t border-slate-100 w-full text-[10px] font-bold text-ebit-primary uppercase">
                            Oracle • SAP • TOTVS
                        </div>
                    </div>

                    {/* Arrow */}
                    <div className="flex items-center justify-center text-ebit-dark/30">
                        <ArrowRight className="w-8 h-8" />
                    </div>

                    {/* Block 2 */}
                    <div className="flex-1 bg-gradient-to-b from-white to-slate-50 border border-slate-200 rounded-lg p-6 flex flex-col items-center text-center hover:border-ebit-primary transition-colors">
                        <FileCode className="w-8 h-8 text-ebit-dark mb-3" />
                        <h4 className="font-bold text-ebit-dark">Fiscal</h4>
                        <span className="text-xs text-slate-500 mb-2">NF-e e Obrigações</span>
                        <div className="mt-auto pt-2 border-t border-slate-100 w-full text-[10px] font-bold text-ebit-primary uppercase">
                            TR • Synchro • Mastersaf
                        </div>
                    </div>

                    {/* Arrow */}
                    <div className="flex items-center justify-center text-ebit-dark/30">
                        <ArrowRight className="w-8 h-8" />
                    </div>

                     {/* Block 3 */}
                     <div className="flex-1 bg-gradient-to-b from-white to-slate-50 border border-slate-200 rounded-lg p-6 flex flex-col items-center text-center hover:border-ebit-primary transition-colors border-b-4 border-b-ebit-highlight">
                        <Cpu className="w-8 h-8 text-ebit-dark mb-3" />
                        <h4 className="font-bold text-ebit-dark">IA & Automação</h4>
                        <span className="text-xs text-slate-500 mb-2">Fluxos e Validações</span>
                        <div className="mt-auto pt-2 border-t border-slate-100 w-full text-[10px] font-bold text-ebit-primary uppercase">
                            Captura • Workflow • Audit
                        </div>
                    </div>

                    {/* Arrow */}
                    <div className="flex items-center justify-center text-ebit-dark/30">
                        <ArrowRight className="w-8 h-8" />
                    </div>

                     {/* Block 4 */}
                     <div className="flex-1 bg-gradient-to-b from-white to-slate-50 border border-slate-200 rounded-lg p-6 flex flex-col items-center text-center hover:border-ebit-primary transition-colors">
                        <ShieldAlert className="w-8 h-8 text-ebit-dark mb-3" />
                        <h4 className="font-bold text-ebit-dark">Dados & Compliance</h4>
                        <span className="text-xs text-slate-500 mb-2">Governança</span>
                        <div className="mt-auto pt-2 border-t border-slate-100 w-full text-[10px] font-bold text-ebit-primary uppercase">
                            KPIs • Reporting CFO
                        </div>
                    </div>

                </div>
                <div className="mt-6 text-center text-sm text-slate-500 font-mono border-t border-slate-100 pt-4">
                    Resultado: <strong className="text-ebit-dark">Menos Exceções</strong> • <strong className="text-ebit-dark">Fechamento Previsível</strong> • <strong className="text-ebit-dark">Decisão com Evidências</strong>
                </div>
            </div>
        </FadeIn>

        {/* 4 Cards Grid */}
        <div className="grid md:grid-cols-4 gap-6">
            <FadeIn delay={300}>
                <div className="bg-white/10 backdrop-blur-sm border border-white/10 p-6 rounded hover:bg-white/15 transition-colors">
                    <h3 className="text-white font-bold mb-2">ERP & Integrações</h3>
                    <p className="text-slate-400 text-sm mb-3">Conexão com ERPs corporativos para consistência fiscal na origem.</p>
                    <div className="text-[10px] font-mono text-ebit-highlight">ORACLE • SAP • TOTVS</div>
                </div>
            </FadeIn>
            <FadeIn delay={400}>
                <div className="bg-white/10 backdrop-blur-sm border border-white/10 p-6 rounded hover:bg-white/15 transition-colors">
                    <h3 className="text-white font-bold mb-2">Documentos & IA</h3>
                    <p className="text-slate-400 text-sm mb-3">Automação inteligente para captura, classificação e validação.</p>
                    <div className="text-[10px] font-mono text-ebit-highlight">AUDITORIA • OCR</div>
                </div>
            </FadeIn>
            <FadeIn delay={500}>
                <div className="bg-white/10 backdrop-blur-sm border border-white/10 p-6 rounded hover:bg-white/15 transition-colors">
                    <h3 className="text-white font-bold mb-2">NF-e & Obrigações</h3>
                    <p className="text-slate-400 text-sm mb-3">Gestão unificada de documentos fiscais e obrigações acessórias.</p>
                    <div className="text-[10px] font-mono text-ebit-highlight">RASTREABILIDADE</div>
                </div>
            </FadeIn>
            <FadeIn delay={600}>
                <div className="bg-white/10 backdrop-blur-sm border border-white/10 p-6 rounded hover:bg-white/15 transition-colors">
                    <h3 className="text-white font-bold mb-2">Dados & Compliance</h3>
                    <p className="text-slate-400 text-sm mb-3">Governança de dados para auditoria, compliance e decisões executivas.</p>
                    <div className="text-[10px] font-mono text-ebit-highlight">REPORTING CFO</div>
                </div>
            </FadeIn>
        </div>
      </div>
    </section>
  );
};