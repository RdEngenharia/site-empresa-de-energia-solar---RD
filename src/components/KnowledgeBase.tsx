import React, { useState } from 'react';
import { 
  BookOpen, ChevronDown, ChevronUp, Clock, FileText, HelpCircle,
  TrendingUp, Scale, Zap, Settings, ShieldCheck, Sun
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FaqItem {
  id: string;
  pergunta: string;
  resposta: string;
  tag: string;
}

export default function KnowledgeBase() {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const faqs: FaqItem[] = [
    {
      id: 'faq-1',
      pergunta: 'Por que a minha conta de luz está tão absurdamente cara ultimamente?',
      resposta: 'O custo da energia no Brasil é um dos mais altos do mundo e cresce acima da inflação geral. Além do consumo real, o consumidor é penalizado com bandeiras tarifárias (bandeira amarela, vermelha), impostos pesados em cascata (subindo o valor final por kWh), perdas na rede de transmissão nacional e encargos setoriais. Isso torna a distribuidora um custo perene e abusivo para residências e negócios. Ao produzir sua própria energia solar, você se desvincula deste sistema de preços e blinda seu bolso contra essas variações.',
      tag: 'Custo de Energia'
    },
    {
      id: 'faq-2',
      pergunta: 'Dá para reduzir mesmo até 95% do meu custo de luz mensal?',
      resposta: 'Sim, perfeitamente! A energia solar reduz sua conta de luz para o custo mínimo de faturamento exigido por lei pela distribuidora. Esse custo mínimo representa apenas a taxa de disponibilidade física da rede de energia local (geralmente equivalente a R$ 50 para conexões monofásicas, R$ 80 para bifásicas e R$ 120 para trifásicas) mais a taxa pública de iluminação pública municipal (Cosip). Toda a sua parcela de consumo regular de aparelhos de ar-condicionado, geladeiras, motores e iluminação passa a ser suprida pela sua usina própria.',
      tag: 'Economia Real'
    },
    {
      id: 'faq-3',
      pergunta: 'O que é o tempo de retorno (Payback) e como calcular?',
      resposta: 'O payback solar é o tempo que sua usina leva para "se pagar". É calculado dividindo o valor investido na compra e instalação rápida do sistema pelo quanto você economiza ao deixar de pagar as contas caras de luz. Conforme as tarifas atuais das concessionárias, a maioria das instalações residenciais e comerciais no Brasil se paga integralmente em um período de 3 a 4.5 anos. Como os equipamentos fotovoltaicos têm garantia de desempenho superior a 25 anos, você garante pelo menos duas décadas de geração de energia praticamente de graça.',
      tag: 'Finanças Solares'
    },
    {
      id: 'faq-4',
      pergunta: 'Não tenho o recurso à vista para investir. Consigo parcelar ou financiar?',
      resposta: 'Nós oferecemos opções de financiamento exclusivas para energia solar através de parceiros financeiros conceituados (BV, Santander, Sicredi e outros) com carência de até 120 dias para começar a pagar. O grande segredo é que a parcela do financiamento é estruturada para ficar no mesmo valor ou até mais barata que a sua conta de luz antiga cara. Ou seja, você deixa de pagar um boleto sem retorno para a distribuidora e investe em um patrimônio que se valoriza e é seu!',
      tag: 'Financiamento Inteligente'
    },
    {
      id: 'faq-5',
      pergunta: 'O que acontece em dias de tempestade, nublados ou durante a noite?',
      resposta: 'Seu sistema solar fotovoltaico trabalha no modelo On-Grid (conectado à rede). Nos momentos de sol forte, seus painéis produzem mais energia do que seu imóvel consome, bombeando esse excesso de volta para a rede e gerando créditos automáticos. À noite ou em dias muito nublados e de chuva, você consome a energia da distribuidora exatamente como sempre fez, mas o custo correspondente é debitado dos seus créditos acumulados acumulados durante o dia. Tudo funciona de forma integrada e totalmente automatizada, sem interrupções.',
      tag: 'Funcionamento'
    }
  ];

  return (
    <section id="kb-section" className="py-24 bg-[#0a0e1a] relative border-t border-slate-900">
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-404 text-xs font-semibold tracking-wider uppercase mb-4">
            <BookOpen className="h-3.5 w-3.5" />
            Central de Dúvidas Práticas
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-sans text-white tracking-tight">
            Entenda como <span className="text-amber-400">guerrear contra as contas altas</span>
          </h2>
          <p className="text-slate-400 mt-4 leading-relaxed font-light">
            Esclareça todas as suas dúvidas sobre economia financeira, vida útil do gerador, financiamento facilitado e livre-se de uma vez por todas das faturas caras.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Timeline Process Cards - 5 columns */}
          <div className="lg:col-span-5 bg-slate-900/60 border border-slate-850 rounded-[2rem] p-6 sm:p-7 space-y-6 shadow-xl">
            <h3 className="text-white text-base font-bold uppercase tracking-wider font-mono text-slate-450 flex items-center gap-2">
              <Zap className="h-4 w-4 text-amber-400" />
              Sua Jornada até a Economia Ativa
            </h3>

            {/* Steps tracker map display */}
            <div className="space-y-5 relative pl-4 before:absolute before:left-1 before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-800">
              
              <div className="relative text-xs">
                <span className="absolute -left-[16px] top-1 w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-slate-500 font-mono block">Passo 1</span>
                <span className="text-white font-bold block mt-0.5">Estudo & Dimensionamento</span>
                <span className="text-slate-400 block font-sans font-light mt-1">Analisamos sua conta de energia atual para calcular cientificamente o número exato de placas e inversor que seu telhado precisa.</span>
              </div>

              <div className="relative text-xs">
                <span className="absolute -left-[16px] top-1 w-2.5 h-2.5 rounded-full bg-amber-450" />
                <span className="text-slate-500 font-mono block">Passo 2</span>
                <span className="text-white font-bold block mt-0.5">Proposta e Condições</span>
                <span className="text-slate-400 block font-sans font-light mt-1">Apresentamos o investimento turnkey e fechamos as opções de financiamento com parcelas menores que sua despesa de energia atual.</span>
              </div>

              <div className="relative text-xs">
                <span className="absolute -left-[16px] top-1 w-2.5 h-2.5 rounded-full bg-amber-450" />
                <span className="text-slate-500 font-mono block">Passo 3</span>
                <span className="text-white font-bold block mt-0.5">Instalação e Engenharia</span>
                <span className="text-slate-404 block font-sans font-light mt-1">Nossa equipe especializada fixa as placas com segurança no telhado solar de sua propriedade em média em até 3 dias úteis.</span>
              </div>

              <div className="relative text-xs">
                <span className="absolute -left-[16px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-slate-500 font-mono block">Passo 4</span>
                <span className="text-white font-bold block mt-0.5">Vistoria e Geração Ativa</span>
                <span className="text-slate-404 block font-sans font-light mt-1">Legalizamos o sistema com parecer de acesso da distribuidora local. O relógio bidirecional é ativado e sua economia começa no primeiro segundo!</span>
              </div>

            </div>
          </div>

          {/* Acordion FAQ - 7 columns */}
          <div className="lg:col-span-7 space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                id={`faq-card-${faq.id}`}
                className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition-all shadow-md hover:border-slate-705"
              >
                <button
                  id={`btn-${faq.id}`}
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between p-5 text-left text-white focus:outline-none focus:ring-1 focus:ring-amber-450/25 cursor-pointer"
                >
                  <span className="pr-4 font-sans font-semibold text-sm leading-snug flex items-center gap-2">
                    <HelpCircle className="h-4.5 w-4.5 text-amber-400 flex-shrink-0" />
                    {faq.pergunta}
                  </span>
                  <div className="flex-shrink-0 text-slate-505 p-1">
                    {openId === faq.id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {openId === faq.id && (
                    <motion.div
                      id={`answ-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden border-t border-slate-850"
                    >
                      <div className="p-5 text-xs sm:text-sm text-slate-350 leading-relaxed font-sans font-light bg-slate-950/30 space-y-4">
                        <p>{faq.resposta}</p>
                        <div className="pt-2 flex justify-between items-center flex-wrap gap-2">
                          <span className="text-[10px] font-mono text-amber-400 uppercase font-semibold bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
                            {faq.tag}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono tracking-wider">
                            Guia de Redução RD Solar
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
