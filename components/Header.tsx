import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Serviços', href: '#servicos' },
    { name: 'Fiscal', href: '#fiscal' },
    { name: 'Tecnologia', href: '#tecnologia' },
    { name: 'Entregáveis', href: '#entregaveis' },
    { name: 'Compliance', href: '#compliance' },
    { name: 'Ecossistema', href: '#ecossistema' },
  ];

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-ebit-dark shadow-lg py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-sm flex items-center justify-center font-bold text-lg transition-colors duration-300 ${isScrolled ? 'bg-ebit-highlight text-ebit-dark' : 'bg-gradient-to-br from-ebit-primary to-ebit-support text-white'}`}>
                E
            </div>
            <span className={`font-bold text-2xl tracking-tight transition-colors duration-300 ${isScrolled ? 'text-white' : 'text-ebit-dark'}`}>
                EBIT<span className="text-ebit-highlight">AX</span>
            </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex gap-6 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`text-xs font-bold font-mono transition-colors uppercase tracking-wider hover:text-ebit-highlight ${
                isScrolled ? 'text-slate-300' : 'text-ebit-dark'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contato"
            className={`px-5 py-2 text-xs font-bold rounded-sm transition-all duration-300 ${
                isScrolled 
                ? 'bg-ebit-highlight text-ebit-dark hover:bg-white' 
                : 'bg-ebit-dark text-white hover:text-ebit-highlight hover:shadow-[0_0_15px_rgba(163,219,87,0.4)]'
            }`}
          >
            Fale com Especialista
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className={`lg:hidden transition-colors ${isScrolled ? 'text-white' : 'text-ebit-dark'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-ebit-dark shadow-xl border-t border-white/10 py-4 px-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-slate-200 font-medium py-2 border-b border-white/10 last:border-0 hover:text-ebit-highlight font-mono text-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};