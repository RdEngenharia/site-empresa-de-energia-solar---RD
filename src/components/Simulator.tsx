import React, { useState } from 'react';
import { TipoProjeto } from '../types';
import { Calculator, CheckSquare, ArrowRight, Sun, Zap, Sparkles, TrendingUp, MessageSquare, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface SimulatorProps {
  onStartRequestWithData: (data: { concessionariaId: string; potenciaKwp: number; tipo: TipoProjeto }) => void;
}

export default function Simulator({ onStartRequestWithData }: SimulatorProps) {
  const [valorContaMensal, setValorContaMensal] = useState<number>(850);

  // Consider fixed rate of 1.12 R$ per kWh as directed
  const tarifaKwh = 1.12;

  // 1. Calculate estimated consumption in kWh
  const consumoKwhEstimado = Math.round(valorContaMensal / tarifaKwh);

  // 2. Recommend system size in kWp (average production around 120 kWh per kWp monthly in our coverage region)
  const tamanhoRecomendadoKwp = Math.max(0.5, Number((consumoKwhEstimado / 120).toFixed(2)));

  // 3. Size of system in panel count: Premium panels of 550W
  const POTENCIA_PLACA_W = 550;
  const qtdPlacas = Math.ceil((tamanhoRecomendadoKwp * 1000) / POTENCIA_PLACA_W);

  // 4. Required inverter output power in kW AC (dimensioned to around 85-90% of DC plate peak rating, which is optimal for inverter lifespan)
  const potenciaInversorKw = Math.max(1.0, Number((tamanhoRecomendadoKwp * 0.85).toFixed(1)));

  // 5. Environmental benefits
  const arvoresSalvasAnual = Math.round(tamanhoRecomendadoKwp * 6);
  const co2EvitadoKgAnual = Math.round(tamanhoRecomendadoKwp * 380);

  // WhatsApp payload redirection configuration
  const whatsappNumber = "5573991317853";
  
  const handleFazerOrcamentoWhatsapp = () => {
    const textMessage = 
      `Olá! Fiz a simulação de placas no site da RD Solar e gostaria de solicitar meu orçamento personalizado:\n\n` +
      `📊 *DADOS DA MINHA SIMULAÇÃO:*\n` +
      `• Valor da Conta Mensal: R$ ${valorContaMensal.toLocaleString('pt-BR')}\n` +
      `• Consumo Médio Estimado: ${consumoKwhEstimado.toLocaleString('pt-BR')} kWh/mês (Tarifa R$ 1,12/kWh)\n` +
      `• Tamanho Usina Recomendado: ${tamanhoRecomendadoKwp} kWp\n` +
      `• Quantidade de Placas: ${qtdPlacas} placas (550W cada)\n` +
      `• Potência do Inversor: ${potenciaInversorKw} kW\n\n` +
      `Por favor, elaborem a melhor proposta comercial para o meu perfil!`;
      
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(textMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleNativeProposalFlow = () => {
    onStartRequestWithData({
      concessionariaId: 'coelba', // general fallback
      potenciaKwp: tamanhoRecomendadoKwp,
      tipo: 'Residencial'
    });
  };

  return (
    <section id="simulator-section" className="py-24 bg-slate-950 relative border-t border-slate-900">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/[0.02] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Calculator className="h-4.5 w-4.5 text-amber-400" />
            Dimensionador Solar Premium
          </div>
          <h2 className="text-3xl md:text-5xl font-black mb-6 text-white leading-tight">
            Descubra o tamanho ideal do seu <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">sistema solar</span>
          </h2>
          <p className="text-white/40 text-lg leading-relaxed font-light">
            Digite o valor da sua conta de energia atual para calcularmos instantaneamente o total de placas e o inversor correto de acordo com a tarifa local de <strong className="text-amber-400">R$ 1,12 por kWh</strong>.
          </p>
        </div>

        {/* Simulator Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Form Input Block - 6 Columns */}
          <div className="lg:col-span-6 bg-white/[0.02] border border-white/10 rounded-[2.5rem] p-6 sm:p-10 space-y-8 shadow-2xl relative bg-slate-900/40">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/[0.03] rounded-full blur-2xl z-0" />
            
            <div className="relative z-10 space-y-6">
              <h3 className="text-white text-xl font-black flex items-center gap-2.5 border-b border-white/5 pb-5">
                <Sun className="h-5.5 w-5.5 text-amber-400" />
                Seu Gasto Mensal Atual
              </h3>

              {/* Slider & Input: Monthly Bill Cost */}
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest font-mono text-white/50">
                  <span>Valor Médio da Fatura de Luz</span>
                  <div className="flex items-center gap-1.5 bg-slate-950 rounded-xl border border-white/10 px-4 py-2">
                    <span className="text-white/40 font-bold font-mono text-xs">R$</span>
                    <input
                      type="number"
                      id="conta-input-raw"
                      value={valorContaMensal || ''}
                      min={100}
                      max={200000}
                      onChange={(e) => setValorContaMensal(Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-24 bg-transparent text-right text-amber-400 font-extrabold font-mono focus:outline-none text-base"
                    />
                  </div>
                </div>

                {/* Range scale */}
                <input
                  type="range"
                  id="conta-range-slider"
                  min={150}
                  max={15000}
                  step={50}
                  value={valorContaMensal > 15000 ? 15000 : valorContaMensal}
                  onChange={(e) => setValorContaMensal(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />

                <div className="flex justify-between items-center text-[10px] text-white/20 font-mono">
                  <span>R$ 150</span>
                  <span>R$ 7.500 (Comercial / Agro)</span>
                  <span>R$ 15.000+ (Indústrias)</span>
                </div>
                
                {/* Fast Tag Selection */}
                <div className="flex items-center gap-2 pt-2 flex-wrap">
                  <span className="text-xs text-white/40 font-light mr-1">Exemplos de contas comuns:</span>
                  {[350, 600, 1200, 2500, 5000, 10000].map((kp) => (
                    <button
                      key={kp}
                      type="button"
                      onClick={() => setValorContaMensal(kp)}
                      className={`px-3 py-1.5 text-xs font-mono font-bold rounded-lg border hover:bg-white/10 transition-all cursor-pointer ${
                        valorContaMensal === kp 
                          ? 'bg-amber-450 border-amber-400 text-amber-400' 
                          : 'bg-slate-950 border-white/5 text-white/40'
                      }`}
                    >
                      R$ {kp.toLocaleString('pt-BR')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Context Callout */}
              <div className="p-5 bg-white/[0.01] border border-white/5 rounded-2xl space-y-3">
                <div className="flex items-center gap-2 text-white/80 text-xs font-bold uppercase tracking-wider font-mono">
                  <Zap className="h-4 w-4 text-amber-450" />
                  <span>PREPARADO SOB A REGRA DESEJADA</span>
                </div>
                <p className="text-xs text-white/40 leading-relaxed font-light">
                  De acordo com suas configurações, todos os cálculos de potência baseiam-se em uma tarifa constante de <strong className="text-white">R$ 1,12/kW</strong> e em uma média de radiação solar regional. Não exibimos preços fictícios ou estimativas de instalação genéricas porque cada telhado exige uma engenharia exclusiva de fixação e cabeamento.
                </p>
              </div>
            </div>
          </div>

          {/* Results Block (Plates & Inverters ONLY) - 6 Columns */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            
            <div className="glass-card rounded-[2.5rem] border border-white/10 p-6 sm:p-10 relative overflow-hidden shadow-2xl bg-slate-900/40">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl" />

              <h3 className="text-white/40 text-xs font-bold font-mono uppercase tracking-widest mb-8 flex items-center gap-2">
                <Sparkles className="h-4.5 w-4.5 text-amber-400" />
                Dimensionamento do Sistema Fotovoltaico
              </h3>

              {/* Dynamic Grid Results */}
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                
                {/* Panel count display */}
                <div className="bg-slate-950/70 border border-white/5 hover:border-amber-400/20 rounded-2xl p-6 transition-all space-y-2 relative group">
                  <span className="text-white/30 text-[10px] uppercase font-bold tracking-widest font-mono block">QUANTIDADE DE PLACAS</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-amber-400 font-mono tracking-tight">
                      {qtdPlacas}
                    </span>
                    <span className="text-xs text-white/50 font-sans font-bold">Unidades</span>
                  </div>
                  <span className="text-[10px] text-white/40 block leading-tight font-light pt-1">
                    Painéis Mono-Casser Ultra Premium de <strong className="text-white/60 font-semibold">550W</strong>.
                  </span>
                  <span className="text-[9px] text-white/30 block leading-tight font-light">
                    Área útil aproximada: <strong className="text-amber-400/80">{(qtdPlacas * 2.4).toFixed(1)} m²</strong>.
                  </span>
                </div>

                {/* Inverter power description */}
                <div className="bg-slate-950/70 border border-white/5 hover:border-amber-400/20 rounded-2xl p-6 transition-all space-y-2 relative group">
                  <span className="text-white/30 text-[10px] uppercase font-bold tracking-widest font-mono block">POTÊNCIA DO INVERSOR</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-amber-400 font-mono tracking-tight">
                      {potenciaInversorKw}
                    </span>
                    <span className="text-xs text-white/50 font-sans font-bold">kW (AC)</span>
                  </div>
                  <span className="text-[10px] text-white/40 block leading-tight font-light pt-1">
                    Inversores de Alta Performance com certificação INMETRO tipo A.
                  </span>
                  <span className="text-[9px] text-white/30 block leading-tight font-light">
                    Monitoramento gratuito via <strong className="text-amber-400/80">Wi-Fi integrado</strong>.
                  </span>
                </div>

              </div>

              {/* Action Button: WhatsApp Budget Submission (The primary explicit conversion) */}
              <div className="space-y-3">
                <button
                  id="btn-orcamento-whatsapp"
                  onClick={handleFazerOrcamentoWhatsapp}
                  className="w-full py-4.5 rounded-2xl text-xs font-black uppercase tracking-widest text-slate-950 bg-amber-400 hover:bg-amber-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <MessageSquare className="h-5 w-5 text-slate-950 fill-none" />
                  <span>Enviar Simulação para WhatsApp da RD Solar</span>
                </button>
              </div>

              <span className="text-[9px] text-white/30 text-center block leading-tight font-light mt-5">
                *O valor de aquisição, instalação e homologação será dimensionado individualmente pelo engenheiro técnico comercial responsável da RD Solar no WhatsApp.
              </span>

            </div>

            {/* Checklist items environmental tracker */}
            <div className="glass-card rounded-[2rem] border border-white/5 p-6 sm:p-7 space-y-3.5">
              <h4 className="text-white text-xs font-black uppercase tracking-widest font-mono flex items-center gap-2 border-b border-white/5 pb-3">
                <TrendingUp className="h-4.5 w-4.5 text-amber-400" />
                Vantagens Ecológicas / ano:
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2.5 text-xs text-white/50 leading-relaxed font-sans font-light">
                  <CheckSquare className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>Seu sistema equivale ao plantio de até <strong>{arvoresSalvasAnual} árvores</strong> todos os anos.</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-white/50 leading-relaxed font-sans font-light">
                  <CheckSquare className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>Você evita o lançamento de <strong>{co2EvitadoKgAnual} kg de CO2</strong> nocivos à atmosfera terrestre.</span>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
