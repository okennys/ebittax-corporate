import React from 'react';
import { Linkedin, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contato" className="relative bg-tech-grain text-slate-300 py-16 border-t border-white/10">
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
                 <div className="w-8 h-8 bg-ebit-highlight rounded-sm flex items-center justify-center text-ebit-dark font-bold text-lg shadow-[0_0_15px_rgba(163,219,87,0.3)]">
                    E
                </div>
                <span className="font-bold text-2xl text-white tracking-tight">
                    EBIT<span className="text-ebit-highlight">AX</span>
                </span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm mb-6 text-slate-400 font-light font-mono text-xs opacity-80">
                > Tax Intelligence & Technology.<br/>
                > Fale com a EBITAX para entender escopo, modelo de operação e um plano executável.<br/>
            </p>
            <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center hover:bg-ebit-highlight hover:text-ebit-dark transition-all duration-300 border border-white/10 hover:border-ebit-highlight">
                    <Linkedin className="w-5 h-5" />
                </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 font-mono text-sm text-ebit-primary">./MAPA</h4>
            <ul className="space-y-3 text-sm font-light text-slate-400">
                <li><a href="#servicos" className="hover:text-ebit-highlight transition-colors duration-300 hover:pl-2 block">Serviços</a></li>
                <li><a href="#fiscal" className="hover:text-ebit-highlight transition-colors duration-300 hover:pl-2 block">Fiscal & Tributário</a></li>
                <li><a href="#tecnologia" className="hover:text-ebit-highlight transition-colors duration-300 hover:pl-2 block">Tecnologia</a></li>
                <li><a href="#compliance" className="hover:text-ebit-highlight transition-colors duration-300 hover:pl-2 block">Compliance</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 font-mono text-sm text-ebit-primary">./CONTATO</h4>
            <ul className="space-y-4 text-sm font-light text-slate-400">
                <li className="flex items-center gap-3 group">
                    <Mail className="w-4 h-4 text-ebit-highlight" />
                    <a href="mailto:contato@ebitax.com.br" className="group-hover:text-white transition-colors">contato@ebitax.com.br</a>
                </li>
                <li className="flex items-start gap-3 group">
                    <MapPin className="w-4 h-4 text-ebit-highlight mt-1" />
                    <span>
                        São Paulo, SP<br/>
                        Brasil
                    </span>
                </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            <p>&copy; {new Date().getFullYear()} EBITAX — Tax Intelligence & Technology</p>
            <p>Governança, inovação e execução para operações fiscais.</p>
        </div>
      </div>
    </footer>
  );
};