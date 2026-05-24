import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Simulator from './components/Simulator';
import KnowledgeBase from './components/KnowledgeBase';
import Footer from './components/Footer';

import { 
  Sun, CheckCircle2, ShieldCheck, Zap, ArrowRight, Star, Clock, 
  Settings, Award, Sparkles, Building, Handshake, ShieldAlert,
  PhoneCall, Mail, MessageCircle, Shield, Smartphone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TipoProjeto } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('inicio');

  // WhatsApp Link
  const whatsappNumber = "5573991317853";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Olá! Vim pelo site da RD Solar e gostaria de solicitar uma simulação para reduzir minha conta de energia cara.`;

  // Quick action from Simulator to request via WhatsApp
  const handleStartRequestWithData = (data: { concessionariaId: string; potenciaKwp: number; tipo: TipoProjeto }) => {
    const panelsCount = Math.ceil((data.potenciaKwp * 1000) / 550);
    const inverterPowerKw = Math.max(1.0, Number((data.potenciaKwp * 0.85).toFixed(1)));
    const textMessage = 
      `Olá! Fiz a simulação de placas no site da RD Solar e gostaria de solicitar meu orçamento personalizado:\n\n` +
      `📊 *DADOS DA MINHA SIMULAÇÃO:*\n` +
      `• Tipo de Projeto: ${data.tipo}\n` +
      `• Tamanho Usina Recomendado: ${data.potenciaKwp} kWp\n` +
      `• Quantidade de Placas: ${panelsCount} placas (550W cada)\n` +
      `• Potência do Inversor: ${inverterPowerKw} kW\n\n` +
      `Por favor, elaborem a melhor proposta comercial para o meu perfil!`;
      
    const directUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(textMessage)}`;
    window.open(directUrl, '_blank');
  };

  return (
    <div id="solar-app-wrapper" className="min-h-screen bg-slate-950 text-white flex flex-col justify-between font-sans selection:bg-amber-400/30 selection:text-white relative overflow-hidden">
      
      {/* Background Radial depth glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-amber-500/[0.01]" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-full h-[800px] bg-glow-radial" />
      </div>

      {/* Top Header layout */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Viewport Container */}
      <main className="flex-grow relative z-10">
        <AnimatePresence mode="wait">
          
          {/* LANDING TAB: Início & Diferenciais */}
          {activeTab === 'inicio' && (
            <motion.div
              key="inicio-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-0"
            >
              {/* Premium Hero section */}
              <Hero 
                onStartSimulation={() => { setActiveTab('simulador'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                onStartRequest={() => { window.open(whatsappUrl, '_blank'); }}
              />

              {/* SEÇÃO BENEFÍCIOS */}
              <section id="beneficios" className="py-32 px-6 bg-white/[0.01] border-t border-white/5">
                <div className="max-w-7xl mx-auto">
                  <div className="text-center mb-20">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/5 border border-amber-500/20 text-amber-400 text-xs font-semibold tracking-wider uppercase mb-4">
                      <Award className="h-4 w-4" />
                      Fuja dos Boletos Abusivos
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black mb-6 text-white leading-tight">Chega de trabalhar para <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-450 to-orange-400">pagar conta de luz barulhenta</span></h2>
                    <p className="text-white/40 max-w-2xl mx-auto text-lg leading-relaxed font-light">
                      Cada aumento de tarifa corrói o orçamento de sua família e o lucro de sua empresa. Com a tecnologia RD Solar, você produz sua autonomia.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-3 gap-8">
                    
                    {/* Bullet 1 */}
                    <div className="glass-card p-10 rounded-[2.5rem] hover:bg-white/5 hover:border-amber-500/20 transition-all group border border-white/5 bg-slate-900/40">
                      <div className="mb-8 text-amber-450 group-hover:scale-110 transition-transform">
                        <Zap className="w-8 h-8" />
                      </div>
                      <h3 className="text-2xl font-bold mb-4">Até 95% de Retenção</h3>
                      <p className="text-white/40 leading-relaxed text-sm font-light">
                        Diminua sua conta atual para a tarifa mínima de disponibilidade da rede. Todo o resto é convertido em economia imediata para usufruir como quiser.
                      </p>
                    </div>

                    {/* Bullet 2 */}
                    <div className="glass-card p-10 rounded-[2.5rem] hover:bg-white/5 hover:border-amber-500/20 transition-all group border border-white/5 bg-slate-900/40">
                      <div className="mb-8 text-amber-450 group-hover:scale-110 transition-transform">
                        <Smartphone className="w-8 h-8" />
                      </div>
                      <h3 className="text-2xl font-bold mb-4">Financiamento Inteligente</h3>
                      <p className="text-white/40 leading-relaxed text-sm font-light">
                        Pague parcelas mensais que cabem perfeitamente no seu bolso, muitas vezes abaixo do valor que você atualmente desperdiça com a sua distribuidora convencional.
                      </p>
                    </div>

                    {/* Bullet 3 */}
                    <div className="glass-card p-10 rounded-[2.5rem] hover:bg-white/5 hover:border-amber-500/20 transition-all group border border-white/5 bg-slate-900/40">
                      <div className="mb-8 text-amber-450 group-hover:scale-110 transition-transform">
                        <Shield className="w-8 h-8" />
                      </div>
                      <h3 className="text-2xl font-bold mb-4">Usinas de Alta Durabilidade</h3>
                      <p className="text-white/40 leading-relaxed text-sm font-light">
                        Módulos solares com garantia estrutural e de performance superior a 25 anos. Projetados com tripla camada de proteção para resistir a intempéries extremas.
                      </p>
                    </div>

                  </div>
                </div>
              </section>

              {/* SEÇÃO PORTFÓLIO ACCESSIBLE */}
              <Portfolio />

              {/* SEÇÃO SOLUÇÕES DA ENGENHARIA */}
              <section id="solucoes" className="py-32 px-6 bg-white/[0.01] border-b border-t border-white/5">
                <div className="max-w-7xl mx-auto">
                  <div className="flex flex-col lg:flex-row items-end justify-between mb-20 gap-8 text-center lg:text-left">
                    <div className="max-w-2xl">
                      <h2 className="text-3xl md:text-5xl font-black mb-6 text-white leading-tight">Soluções completas para <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">reduzir sua tarifa</span></h2>
                      <p className="text-white/40 text-lg leading-relaxed font-light">Seja para a tranquilidade do seu lar ou para turbinar as margens financeiras do seu estabelecimento comercial.</p>
                    </div>
                    <div className="hidden lg:block text-white/20 font-mono text-sm tracking-widest uppercase">
                      RD SOLAR // SAVINGS DESIGN
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    
                    {/* Sol 1 */}
                    <div className="glass-card p-10 rounded-[3rem] group relative overflow-hidden border border-white/5 bg-slate-900/40">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-3xl rounded-full" />
                      <div className="flex items-center gap-4 mb-8">
                        <div className="bg-amber-500/10 p-4 rounded-2xl text-amber-440">
                          <Zap className="w-8 h-8" />
                        </div>
                        <h3 className="text-3xl font-black text-white">Sistemas Residenciais</h3>
                      </div>
                      <p className="text-white/40 text-base mb-8 leading-relaxed font-light">
                        Ligue o ar-condicionado à vontade, aqueça sua piscina e carregue seu carro elétrico sem o terror de olhar o medidor elétrico no fim do mês. Segurança e modernidade para seu lar.
                      </p>
                      <div className="w-full h-48 bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center overflow-hidden transition-all">
                        <img 
                          src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800" 
                          referrerPolicy="no-referrer"
                          alt="Solar Panel Roof" 
                          className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-500"
                        />
                      </div>
                    </div>

                    {/* Sol 2 */}
                    <div className="glass-card p-10 rounded-[3rem] group relative overflow-hidden border border-white/5 bg-slate-900/40">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-3xl rounded-full" />
                      <div className="flex items-center gap-4 mb-8">
                        <div className="bg-amber-500/10 p-4 rounded-2xl text-amber-440">
                          <Settings className="w-8 h-8" />
                        </div>
                        <h3 className="text-3xl font-black text-white">Sistemas Empresariais</h3>
                      </div>
                      <p className="text-white/40 text-base mb-8 leading-relaxed font-light">
                        Ideal para padarias, clínicas, mercados, hotéis e indústrias que operam com alto consumo nos horários de pico. Converta seus custos fixos operacionais de luz em pura margem líquida.
                      </p>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="glass-card p-6 rounded-2xl text-center border-white/5 bg-slate-950/60">
                          <div className="text-amber-400 font-bold mb-1 font-sans">Comércio & Serviços</div>
                          <div className="text-[10px] text-white/30 uppercase tracking-widest font-mono">Retorno em até 3 anos</div>
                        </div>
                        <div className="glass-card p-6 rounded-2xl text-center border-white/5 bg-slate-950/60">
                          <div className="text-amber-400 font-bold mb-1 font-sans">Agro & Usinas</div>
                          <div className="text-[10px] text-white/30 uppercase tracking-widest font-mono">Atendimento Trifásico</div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </section>

              {/* SEÇÃO PROCESSO DESCOMPLICADO */}
              <section id="processo" className="py-32 px-6 bg-amber-500/[0.01] border-b border-light border-slate-900">
                <div className="max-w-7xl mx-auto">
                  <div className="max-w-3xl mb-20 text-center lg:text-left mx-auto lg:mx-0">
                    <h2 className="text-3xl md:text-5xl font-black mb-8 text-white leading-tight">Transparência total<br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">da assinatura até a ativação.</span></h2>
                    <p className="text-white/40 text-lg leading-relaxed font-light font-sans">Sem letras miúdas ou burocracias técnicas exaustivas. Cuidamos de ponta a ponta para você.</p>
                  </div>

                  <div className="grid md:grid-cols-3 gap-10">
                    
                    {/* Step 1 */}
                    <div className="relative p-8 glass-card rounded-[2.5rem] border-white/5 border bg-slate-900/40">
                      <div className="text-4xl font-black text-white/10 mb-6 font-mono tracking-tighter">01</div>
                      <h3 className="text-2xl font-bold mb-4 text-white font-sans">Estudo de Viabilidade</h3>
                      <p className="text-white/40 leading-relaxed text-sm font-light">
                        Fazemos uma análise técnica rápida e sem compromisso. Com a conta de luz, dimensionamos a quantidade ideal de painéis adequados ao seu telhado.
                      </p>
                      <div className="hidden lg:block absolute -right-5 top-1/2 -translate-y-1/2 text-amber-500">
                        <ArrowRight className="w-8 h-8 opacity-20" />
                      </div>
                    </div>

                    {/* Step 2 */}
                    <div className="relative p-8 glass-card rounded-[2.5rem] border-white/5 border bg-slate-900/40">
                      <div className="text-4xl font-black text-white/10 mb-6 font-mono tracking-tighter">02</div>
                      <h3 className="text-2xl font-bold mb-4 text-white font-sans">Instalação Express</h3>
                      <p className="text-white/40 leading-relaxed text-sm font-light">
                        Nossos técnicos realizam a fixação segura das estruturas de alumínio e instalação elétrica dos módulos no seu imóvel. Tudo de forma higiênica e profissional.
                      </p>
                      <div className="hidden lg:block absolute -right-5 top-1/2 -translate-y-1/2 text-amber-500">
                        <ArrowRight className="w-8 h-8 opacity-20" />
                      </div>
                    </div>

                    {/* Step 3 */}
                    <div className="relative p-8 glass-card rounded-[2.5rem] border-white/5 border bg-slate-900/40">
                      <div className="text-4xl font-black text-white/10 mb-6 font-mono tracking-tighter">03</div>
                      <h3 className="text-2xl font-bold mb-4 text-white font-sans">Aprovação & Geração</h3>
                      <p className="text-white/40 leading-relaxed text-sm font-light">
                        Cuidamos de toda a legalização do projeto junto à sua concessionária para ativação do relógio de luz bidirecional. Prontinho para economizar!
                      </p>
                    </div>

                  </div>

                  <div className="mt-16 text-center">
                    <div className="inline-flex items-center gap-3 px-6 py-3 glass-card rounded-2xl border-amber-500/20 border bg-slate-900/40">
                      <ShieldCheck className="w-5 h-5 text-amber-400" />
                      <span className="text-sm font-bold text-white/50">Garantia RD Solar: Seu telhado produzindo autonomia com faturas minimizadas.</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* DIRECT CONTACT PATH */}
              <section id="contact-channels" className="py-24 bg-slate-950 relative border-t border-white/5">
                <div className="max-w-5xl mx-auto px-6 sm:px-8 text-center space-y-8">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-404 text-xs font-semibold tracking-wider uppercase">
                    <PhoneCall className="h-4 w-4 text-amber-400" />
                    Atendimento de Vendas RD Solar
                  </div>
                  <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
                    Solicite seu orçamento sem compromisso
                  </h2>
                  <p className="text-white/50 max-w-2xl mx-auto text-base md:text-lg leading-relaxed font-light">
                    Nossos consultores comerciais estão online no WhatsApp prontos para tirar suas dúvidas, simular condições de financiamento e apresentar a melhor solução solar para sua residência ou empresa.
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                    <button
                      onClick={() => window.open(whatsappUrl, '_blank')}
                      className="bg-amber-400 text-slate-950 px-8 py-4.5 rounded-full font-black text-sm uppercase tracking-wider flex items-center gap-2.5 hover:shadow-[0_0_35px_rgba(245,158,11,0.45)] transition-all active:scale-95 duration-300 cursor-pointer"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Falar com Consultor Comercial
                    </button>
                    <div className="text-xs font-mono text-white/40">
                      Resposta média em <strong className="text-emerald-400">5 minutes</strong>
                    </div>
                  </div>
                </div>
              </section>

              {/* Knowledge education center */}
              <KnowledgeBase />

              {/* CTA CARD AT THE BOTTOM */}
              <section className="py-24 px-6 relative overflow-hidden bg-slate-950/40">
                <div className="max-w-5xl mx-auto text-center relative z-10">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="p-16 md:p-20 rounded-[4rem] bg-gradient-to-br from-white/5 to-white/[0.01] border border-white/10 shadow-3xl relative overflow-hidden"
                  >
                    <h2 className="text-4xl md:text-6xl font-black mb-10 text-white leading-tight">Chega de queimar dinheiro.<br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400 font-black">Zere sua fatura hoje.</span></h2>
                    <p className="text-lg text-white/40 mb-12 max-w-xl mx-auto font-light">
                      Não jogue seu capital fora pagando faturas caras de energia. Instale suas próprias placas fotovoltaicas e economize de imediato.
                    </p>
                    <button 
                      onClick={() => window.open(whatsappUrl, '_blank')}
                      className="bg-amber-400 text-slate-950 px-10 py-5 rounded-full font-black text-lg hover:shadow-[0_0_50px_rgba(245,158,11,0.5)] transition-all active:scale-95 duration-500 inline-flex items-center gap-3 cursor-pointer"
                    >
                      <MessageCircle className="w-6 h-6" /> Solicitar Orçamento no WhatsApp
                    </button>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[120px] -z-10" />
                  </motion.div>
                </div>
              </section>

            </motion.div>
          )}

          {/* PORTFOLIO ACCESSIBLE VIEW INDIVIDUALLY */}
          {activeTab === 'portfolio' && (
            <motion.div
              key="portfolio-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="pt-10"
            >
              <Portfolio />
            </motion.div>
          )}

          {/* SIMULATOR ACCESSIBLE VIEW INDIVIDUALLY */}
          {activeTab === 'simulador' && (
            <motion.div
              key="simulador-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="pt-10"
            >
              <Simulator onStartRequestWithData={handleStartRequestWithData} />
            </motion.div>
          )}

          {/* FAQ EDUCATION CENTER PATH ACCESSIBLE */}
          {activeTab === 'ajuda' && (
            <motion.div
              key="ajuda-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="pt-10"
            >
              <KnowledgeBase />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer is constant */}
      <Footer setActiveTab={setActiveTab} />

      {/* Botão Flutuante WhatsApp */}
      <motion.a 
        href={whatsappUrl}
        target="_blank" 
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1, rotate: 10 }}
        className="fixed bottom-10 right-10 z-50 bg-amber-400 text-slate-950 p-5 rounded-2xl shadow-[0_0_40px_rgba(245,158,11,0.4)] group flex items-center justify-center cursor-pointer"
      >
        <MessageCircle className="w-8 h-8 text-slate-950 fill-none" />
        <span className="absolute right-full mr-5 bg-white text-slate-950 px-5 py-3 rounded-2xl text-xs font-black shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-slate-200">
          Reduzir Minha Fatura no WhatsApp
        </span>
      </motion.a>

    </div>
  );
}
