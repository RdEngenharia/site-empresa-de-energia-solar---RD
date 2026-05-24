import React, { useState, useEffect } from 'react';
import { Sun, Menu, X, FileSignature, Calculator, Briefcase, BookOpen, Search, LogIn, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoUrl, setLogoUrl] = useState<string>('');
  const [hasLogo, setHasLogo] = useState(false);

  // WhatsApp configuration
  const whatsappNumber = "5573991317853";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Olá! Vim pelo site da RD Solar e gostaria de solicitar uma simulação de economia de energia.`;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    // Test logo locations inside Vite public dir
    const testImagePaths = ['/assets/logo.png', '/assets/logo/logo.png', '/logo.png'];
    let found = false;

    const checkNext = (index: number) => {
      if (index >= testImagePaths.length || found) return;
      
      const img = new Image();
      img.src = testImagePaths[index];
      img.onload = () => {
        setLogoUrl(testImagePaths[index]);
        setHasLogo(true);
        found = true;
      };
      img.onerror = () => {
        checkNext(index + 1);
      };
    };

    checkNext(0);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'inicio', label: 'Início', icon: Sun },
    { id: 'portfolio', label: 'Projetos', icon: Briefcase },
    { id: 'simulador', label: 'Simulador', icon: Calculator },
    { id: 'ajuda', label: 'Dúvidas', icon: BookOpen },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-slate-950/80 backdrop-blur-xl border-b border-white/5 py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo brand area */}
          <div 
            id="logo-container"
            className="flex items-center gap-3 cursor-pointer select-none group" 
            onClick={() => { setActiveTab('inicio'); setMobileMenuOpen(false); }}
          >
            {hasLogo && logoUrl ? (
              <motion.img 
                whileHover={{ scale: 1.05 }}
                src={logoUrl} 
                alt="RD Solar logo" 
                className="h-11 md:h-13 w-auto object-contain rounded-lg"
                referrerPolicy="no-referrer"
              />
            ) : (
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-400 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.35)] animate-pulse"
              >
                <span className="text-slate-950 font-black text-lg">RD</span>
              </motion.div>
            )}
            <div className="flex flex-col">
              <span className="font-bold text-lg md:text-xl tracking-tight text-white group-hover:text-amber-405 transition-colors">
                RD <span className="text-amber-400">Solar</span>
              </span>
              <span className="text-[9px] -mt-1 text-slate-500 uppercase tracking-widest font-mono">
                Energia Solar Inteligente
              </span>
            </div>
          </div>

          {/* Desktop Nav links */}
          <nav id="desktop-navbar" className="hidden lg:flex items-center gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isSelected = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-btn-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 ${
                    isSelected
                      ? 'text-white font-bold'
                      : 'text-white/60 hover:text-amber-450 hover:bg-white/[0.03]'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isSelected ? 'text-amber-400' : 'text-white/60'}`} />
                  <span>{item.label}</span>
                  {isSelected && (
                    <motion.div
                      layoutId="activeNavBackground"
                      className="absolute inset-0 rounded-full bg-amber-450/10 -z-10 border border-amber-405/20"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action CTA triggers */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              id="header-cta-whatsapp"
              onClick={() => window.open(whatsappUrl, '_blank')}
              className="bg-amber-400 text-slate-950 px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest hover:shadow-[0_0_25px_rgba(245,158,11,0.4)] transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              <MessageSquare className="h-4 w-4" />
              Falar Via WhatsApp
            </button>
          </div>

          {/* Mobile Hamburguer button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              id="btn-mobile-menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-white/70 hover:text-amber-450 focus:outline-none bg-white/5 border border-white/10 transition-colors"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-slate-950/95 backdrop-blur-2xl border-b border-white/5 py-6 px-6 z-40 overflow-hidden"
          >
            <div className="flex flex-col gap-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isSelected = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-mobile-${item.id}`}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full py-3.5 px-5 rounded-xl text-sm font-bold uppercase tracking-wider flex items-center gap-3 transition-all ${
                      isSelected
                        ? 'bg-amber-400 text-slate-950 font-black'
                        : 'text-white/70 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Icon className={`h-5 w-5 ${isSelected ? 'text-slate-950' : 'text-amber-450'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              
              <div className="h-px bg-white/5 my-2" />
              
              <div className="mt-1">
                <button
                  id="cta-whatsapp-mobile-menu"
                  onClick={() => {
                    window.open(whatsappUrl, '_blank');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-3.5 px-4 rounded-xl text-xs font-black uppercase tracking-widest text-center text-slate-950 bg-amber-400 hover:bg-amber-305 flex items-center justify-center gap-2"
                >
                  <MessageSquare className="h-4 w-4" />
                  Orçar pelo WhatsApp
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
