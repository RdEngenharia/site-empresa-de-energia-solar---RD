import React from 'react';
import { Sun, CheckCircle2, ShieldAlert, Zap, ArrowRight, Star, Clock, Heart, Award, ShieldCheck, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onStartSimulation: () => void;
  onStartRequest: () => void;
}

export default function Hero({ onStartSimulation, onStartRequest }: HeroProps) {
  // WhatsApp Link
  const whatsappUrl = "https://wa.me/5573991317853?text=Olá! Gostaria de fazer um orçamento com a RD Solar e economizar na minha conta de luz.";

  return (
    <section className="relative pt-44 pb-24 md:pt-48 md:pb-32 px-6 z-10 overflow-hidden bg-slate-950">
      
      {/* Background Solar Ray Glow pattern */}
      <div className="absolute inset-x-0 top-0 h-[600px] bg-slate-950 flex justify-center -z-20 pointer-events-none">
        <div className="w-[850px] h-[350px] bg-amber-500/[0.04] rounded-full blur-[100px]" />
        <div className="w-[450px] h-[250px] bg-emerald-500/[0.03] rounded-full blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 relative">
        
        {/* Left side Content layout */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center lg:text-left"
        >
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20 text-amber-404 rounded-full text-xs font-bold uppercase tracking-[0.15em] mb-8">
            <ShieldCheck className="w-4.5 h-4.5 text-amber-400" /> Economize até 95% Já • Equipamentos Premium
          </div>
          
          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-[1.1] mb-8 text-white">
            Chega de sustos com <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-emerald-400">contas de energia caras e abusivas.</span>
          </h1>
          
          {/* Subtitles Description */}
          <p className="text-base md:text-lg text-white/50 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
            Não dê mais o seu dinheiro suado para as concessionárias de energia. Com os geradores fotovoltaicos inteligentes da RD Solar, você produz sua própria energia limpa, protege seu negócio ou família contra bandeiras tarifárias e reduz sua conta para a taxa básica.
          </p>

          {/* Pricing Info Card Widget */}
          <div className="flex flex-col items-center lg:items-start gap-6">
            <div className="bg-white/[0.03] border border-white/10 px-6 py-4 rounded-3xl flex items-center gap-4 group hover:bg-white/5 transition-colors">
              <div className="text-3xl font-black text-amber-400 font-mono">95%</div>
              <div className="h-10 w-px bg-white/10" />
              <div className="text-left font-sans">
                <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">REDUÇÃO DO CUSTO</div>
                <div className="text-xs font-bold text-white/80">Economia real garantida no primeiro mês</div>
              </div>
            </div>

            {/* Core Action Trigger buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <button 
                onClick={onStartSimulation}
                className="bg-amber-400 text-slate-950 px-8 py-4.5 rounded-full font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 hover:shadow-[0_0_35px_rgba(245,158,11,0.45)] transition-all active:scale-95 duration-300 cursor-pointer group"
              >
                <Zap className="w-5 h-5 text-slate-950" />
                <span>Simular Minha Economia Grátis</span>
              </button>
              
              <a 
                href={whatsappUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                className="bg-emerald-500 border border-emerald-400/20 px-8 py-4.5 rounded-full font-bold text-sm uppercase tracking-wider text-slate-950 hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Falar no WhatsApp</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>

          {/* Quick Metrics bullets */}
          <div className="grid grid-cols-2 gap-4 mt-12 text-white/40 text-xs font-mono max-w-lg border-t border-white/5 pt-8 mx-auto lg:mx-0">
            <div className="flex items-center gap-2">
              <Check className="h-4.5 w-4.5 text-amber-400 flex-shrink-0" />
              <span>Instalação rápida e descomplicada</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4.5 w-4.5 text-amber-400 flex-shrink-0" />
              <span>Financiamento em até 100% do sistema</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4.5 w-4.5 text-amber-400 flex-shrink-0" />
              <span>Garantia de até 25 anos nas placas</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4.5 w-4.5 text-amber-400 flex-shrink-0" />
              <span>Parcele seu sistema na conta de luz</span>
            </div>
          </div>
        </motion.div>

        {/* Right side graphical card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="flex-1 relative hidden lg:block"
        >
          <div className="glass-card rounded-[3rem] p-4 shadow-2xl relative border-white/10 bg-slate-950/60 overflow-hidden">
            {/* Ambient image background */}
            <div className="h-96 w-full rounded-[2.5rem] bg-slate-900 border border-white/5 flex flex-col justify-between p-8 relative overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-amber-500/[0.03] rounded-full blur-[50px]" />
              
              {/* Top Meta info */}
              <div className="flex justify-between items-start z-10 border-b border-slate-800 pb-4">
                <div>
                  <span className="text-[10px] text-amber-450 font-bold uppercase tracking-widest font-mono">Seu Bolso Agradece</span>
                  <h3 className="text-white text-2xl font-black mt-1 font-sans">Efeito RD Solar</h3>
                </div>
                <div className="px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-450 text-[10px] font-bold tracking-wider font-mono">
                  LIGUE O MODO ECONOMIA
                </div>
              </div>

              {/* Graphical Performance indicators */}
              <div className="space-y-6 z-10 my-6">
                
                {/* Metric 1 */}
                <div>
                  <div className="flex justify-between text-xs text-white/50 mb-1 font-mono">
                    <span>Custo Médio da Sua Conta Sem Energia Solar</span>
                    <span className="text-red-400 font-bold font-mono">R$ 1.250,00</span>
                  </div>
                  <div className="w-full bg-white/5 h-2.5 rounded-full overflow-hidden border border-white/5">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 1.5 }}
                      className="h-full bg-red-500 rounded-full"
                    />
                  </div>
                </div>

                {/* Metric 2 */}
                <div>
                  <div className="flex justify-between text-xs text-white/50 mb-1 font-mono">
                    <span>Seu Novo Custo Mensal Garantido Com Energia Solar</span>
                    <span className="text-emerald-400 font-bold font-mono">R$ 80,00</span>
                  </div>
                  <div className="w-full bg-white/5 h-2.5 rounded-full border border-white/5">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "6.4%" }}
                      transition={{ duration: 1.5 }}
                      className="h-full bg-emerald-400 rounded-full"
                    />
                  </div>
                </div>

                {/* Metric 3 */}
                <div>
                  <div className="flex justify-between text-xs text-slate-400 mb-1 font-mono">
                    <span>Seu Retorno de Investimento (Payback)</span>
                    <span className="text-amber-400 font-bold font-mono">Rápido (3 a 4 anos)</span>
                  </div>
                  <div className="text-[11px] text-white/40 leading-snug mt-1 font-sans">
                     Depois desse período, o sistema se paga sozinho e você gera energia 100% gratuita por mais de 25 anos.
                  </div>
                </div>

              </div>

              {/* Dynamic status line metrics footer */}
              <div className="flex justify-between items-center z-10 border-t border-white/5 pt-4 font-mono text-[10px] uppercase tracking-wider text-white/40">
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-amber-400" /> Atendimento Exclusivo</span>
                <span className="text-emerald-450">Simulador Ativo</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
