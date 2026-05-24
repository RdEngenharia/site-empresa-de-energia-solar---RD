import React, { useState, useEffect } from 'react';
import { CLIENT_PROTOCOLS_DEFAULT } from '../data';
import { SolicitacaoHomologacao, EtapaHistorico } from '../types';
import { 
  Search, ShieldCheck, Clock, Download, ArrowUpRight, CheckCircle2,
  Calendar, FileText, Send, AlertCircle, FileCheck2, Hammer, ClipboardCheck, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectTrackerProps {
  searchedProtocolId?: string | null;
}

export default function ProjectTracker({ searchedProtocolId }: ProjectTrackerProps) {
  const [searchVal, setSearchVal] = useState<string>('');
  const [project, setProject] = useState<SolicitacaoHomologacao | null>(null);
  const [commentText, setCommentText] = useState<string>('');
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');
  
  // Combine native samples and locally created protocols
  const getCombinedProtocols = (): SolicitacaoHomologacao[] => {
    const rawCustom = localStorage.getItem('rd_homologacoes_custom');
    const customList: SolicitacaoHomologacao[] = rawCustom ? JSON.parse(rawCustom) : [];
    return [...customList, ...CLIENT_PROTOCOLS_DEFAULT];
  };

  useEffect(() => {
    const combined = getCombinedProtocols();
    if (searchedProtocolId) {
      setSearchVal(searchedProtocolId);
      const found = combined.find(p => p.id === searchedProtocolId);
      if (found) {
        setProject(found);
      }
    } else {
      // Default to show the first completed/active protocol as sample
      setProject(combined[0]);
    }
  }, [searchedProtocolId]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchVal.trim()) return;

    const combined = getCombinedProtocols();
    const found = combined.find(
      p => p.id.toLowerCase().trim() === searchVal.toLowerCase().trim()
    );

    if (found) {
      setProject(found);
    } else {
      setProject(null);
      alert('Protocolo de acompanhamento comercial não encontrado! Digite seu código completo (Ex: RD-SOLAR-0931).');
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !project) return;

    const now = new Date();
    const formattedDate = now.toLocaleDateString('pt-BR') + ' ' + now.toLocaleTimeString('pt-BR').substring(0, 5);

    const novoComentario: EtapaHistorico = {
      titulo: 'Mensagem do Cliente enviada',
      descricao: commentText,
      data: formattedDate,
      status: 'concluido',
      icone: 'MessageSquare'
    };

    const updatedProject: SolicitacaoHomologacao = {
      ...project,
      historico: [novoComentario, ...project.historico]
    };

    // Update in localStorage
    const rawCustom = localStorage.getItem('rd_homologacoes_custom');
    let customList: SolicitacaoHomologacao[] = rawCustom ? JSON.parse(rawCustom) : [];

    const isCustom = customList.some(p => p.id === project.id);
    if (isCustom) {
      customList = customList.map(p => p.id === project.id ? updatedProject : p);
    } else {
      customList.push(updatedProject);
    }

    localStorage.setItem('rd_homologacoes_custom', JSON.stringify(customList));
    setProject(updatedProject);
    setCommentText('');
    setFeedbackMsg('Mensagem enviada com sucesso! Um consultor RD Solar entrará em contato.');
    setTimeout(() => setFeedbackMsg(''), 4000);
  };

  // Maps textual status to readable PT-BR customer milestone descriptions
  const parseStatusLabel = (code: string) => {
    switch (code) {
      case 'analise_documental': return 'Aprovação de Engenharia';
      case 'protocolado': return 'Equipamentos Faturados';
      case 'parecer_emitido': return 'Equipamentos a Caminho';
      case 'vistoria_solicitada': return 'Instalação Física';
      case 'vistoria_realizada': return 'Vistoria da Distribuidora';
      case 'aprovado_concluido': return 'Economia de 95% Ativa!';
      default: return 'Usina Gerando Carga';
    }
  };

  const handleDownloadSimulatedFile = (filename: string) => {
    alert(`Iniciando download do arquivo comercial: "${filename}". Em seu e-mail comercial você também recebeu uma cópia assinada digitalmente.`);
  };

  return (
    <section id="tracker-section" className="py-24 bg-slate-950 relative border-t border-slate-900">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Search className="h-4 w-4 text-amber-450" />
            Rastreamento de Ativação RD Solar
          </div>
          <h2 className="text-3xl md:text-5xl font-black mb-6 text-white leading-tight">
            Acompanhe a Sua <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Instalação Solar</span>
          </h2>
          <p className="text-white/40 text-lg leading-relaxed font-light">
            Digite abaixo o protocolo comercial recebido por e-mail ou gerado no simulador para ver o status da entrega dos painéis e agendamento da ativação de seu sistema fotovoltaico.
          </p>
        </div>

        {/* Protocol Search Area */}
        <div className="max-w-xl mx-auto mb-16">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              id="tracker-search-input"
              type="text"
              placeholder="Digite o Protocolo (Ex: RD-SOLAR-0931)"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full bg-slate-900/60 border border-white/10 text-white font-mono pl-12 pr-32 py-4 rounded-full text-xs focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all shadow-xl"
            />
            <div className="absolute left-4.5 top-1/2 -translate-y-1/2">
              <Search className="h-4.5 w-4.5 text-white/30" />
            </div>
            <button
              id="tracker-search-submit"
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs uppercase cursor-pointer transition-all"
            >
              Pesquisar
            </button>
          </form>

          {/* Quick presets helper */}
          <div className="mt-4 text-center">
            <span className="text-xs text-white/30 mr-2">Exemplos para testes rápidos:</span>
            <button 
              onClick={() => { setSearchVal('RD-SOLAR-0931'); setProject(getCombinedProtocols().find(p=>p.id === 'RD-SOLAR-0931') || null); }}
              className="text-xs text-amber-400 hover:text-amber-350 underline font-mono mr-4"
            >
              RD-SOLAR-0931 (Ativo e Reduzido)
            </button>
            <button 
              onClick={() => { setSearchVal('RD-SOLAR-3942'); setProject(getCombinedProtocols().find(p=>p.id === 'RD-SOLAR-3942') || null); }}
              className="text-xs text-amber-400 hover:text-amber-350 underline font-mono"
            >
              RD-SOLAR-3942 (Engenharia Início)
            </button>
          </div>
        </div>

        {/* Display project summary & timeline logs */}
        {project ? (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* Quick Specs / download links card - 5 columns */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="glass-card rounded-[2.5rem] border border-white/10 p-6 sm:p-8 shadow-xl bg-slate-900/50">
                <div className="flex justify-between items-start border-b border-white/5 pb-5 mb-5 gap-3">
                  <div>
                    <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest font-mono block">Código de Rastreamento</span>
                    <h3 className="text-xl font-black font-mono text-amber-400 uppercase tracking-widest mt-1">
                      {project.id}
                    </h3>
                  </div>
                  <span className="text-[10px] px-3 py-1 rounded-full bg-white/5 text-amber-400 font-bold uppercase tracking-wider border border-white/15">
                    {parseStatusLabel(project.statusAtual)}
                  </span>
                </div>

                {/* Project fast specs */}
                <div className="space-y-4 text-xs border-b border-white/5 pb-5 mb-5">
                  <div className="flex items-center justify-between">
                    <span className="text-white/40">Equipe Responsável:</span>
                    <span className="text-white font-bold">Instalações RD Solar</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40 font-sans">Consultor de Vendas:</span>
                    <span className="text-white font-medium">Juliana Ferreira (WhatsApp Ativo)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40 font-sans">Titular do Sistema:</span>
                    <span className="text-white font-bold">{project.clienteNome}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40">Distribuidora Conectada:</span>
                    <span className="text-amber-404 font-bold uppercase font-mono">{project.concessionariaId.replace('_', ' ')}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40">Sua Nova Conta Alvo:</span>
                    <span className="text-emerald-450 font-mono font-bold">~ R$ 85,00 /mês</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40">Capacidade da Usina:</span>
                    <span className="text-amber-400 font-bold block font-mono">{project.potenciaKwp} kWp</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40">Equipamentos Premium:</span>
                    <span className="text-white font-medium max-w-[200px] text-right truncate">
                      {project.marcaModulos}
                    </span>
                  </div>
                </div>

                {/* Simulated file downloads triggers */}
                <div className="space-y-3">
                  <span className="text-[10px] text-white/40 font-bold tracking-widest uppercase block mb-3 font-mono">Documentos do seu Sistema:</span>
                  
                  <button
                    id="btn-dl-art"
                    onClick={() => handleDownloadSimulatedFile('Contrato_Instalacao_RD_Solar_Assinado.pdf')}
                    className="w-full py-3 px-4 rounded-xl text-left bg-slate-950 hover:bg-white/5 hover:text-white text-slate-300 text-xs font-medium border border-white/5 flex items-center justify-between transition-all cursor-pointer"
                  >
                    <span className="flex items-center gap-2 font-sans">
                      <FileCheck2 className="h-4 w-4 text-amber-400" />
                      Contrato de Compra e Instalação (PDF)
                    </span>
                    <Download className="h-3.5 w-3.5 text-white/30" />
                  </button>

                  <button
                    id="btn-dl-blueprint"
                    onClick={() => handleDownloadSimulatedFile('Projeto_Executivo_Eletrico_PV.pdf')}
                    className="w-full py-3 px-4 rounded-xl text-left bg-slate-950 hover:bg-white/5 hover:text-white text-slate-300 text-xs font-medium border border-white/5 flex items-center justify-between transition-all cursor-pointer"
                  >
                    <span className="flex items-center gap-2 font-sans">
                      <Hammer className="h-4 w-4 text-amber-405" />
                      Diagramas Elétricos & Planta de Carga (PDF)
                    </span>
                    <Download className="h-3.5 w-3.5 text-white/30" />
                  </button>

                  {/* Access Parecer */}
                  <button
                    id="btn-dl-parecer"
                    onClick={() => handleDownloadSimulatedFile('Parecer_de_Acesso_Aprovado_Distribuidora.pdf')}
                    className="w-full py-3 px-4 rounded-xl text-left bg-amber-500/10 hover:bg-amber-500/15 border border-amber-500/20 text-amber-400 text-xs font-bold flex items-center justify-between transition-all cursor-pointer"
                  >
                    <span className="flex items-center gap-2 font-sans">
                      <ShieldCheck className="h-4 w-4 text-amber-450 animate-pulse" />
                      Parecer Técnico Aprovado na Distribuidora
                    </span>
                    <Download className="h-3.5 w-3.5 text-amber-400" />
                  </button>
                </div>

              </div>

              {/* Add Comment area */}
              <div className="glass-card rounded-[2.5rem] border border-white/10 p-6 sm:p-8 bg-slate-905/50">
                <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest font-mono block mb-2">Suporte ao Cliente RD Solar</span>
                <p className="text-white/50 text-xs font-light mb-4 leading-relaxed">Se tiver dúvidas sobre datas de entrega ou deseja agendar a instalação física no telhado, envie uma mensagem rápida.</p>

                <form onSubmit={handleAddComment} className="space-y-3">
                  <textarea
                    id="tracker-comment-text"
                    rows={3}
                    placeholder="Escreva sua pergunta aqui..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    className="w-full bg-slate-950 border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-400 transition-all font-sans"
                    required
                  />

                  {feedbackMsg && (
                    <div className="text-emerald-400 text-xs p-2.5 bg-emerald-500/5 rounded-lg flex items-center gap-2 border border-emerald-500/20">
                      <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-400" />
                      <span>{feedbackMsg}</span>
                    </div>
                  )}

                  <button
                    id="tracker-comment-submit"
                    type="submit"
                    className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 text-xs font-bold uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Enviar Mensagem</span>
                    <Send className="h-3.5 w-3.5 text-amber-400" />
                  </button>
                </form>
              </div>

            </div>

            {/* Live timeline logs - 7 columns */}
            <div className="lg:col-span-7 bg-white/[0.02] border border-white/10 rounded-[2.5rem] p-6 sm:p-10 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/[0.03] rounded-full blur-3xl pointer-events-none" />
              
              <h3 className="text-white text-xl font-black border-b border-white/5 pb-5 mb-8 flex items-center gap-3">
                <Clock className="h-5.5 w-5.5 text-amber-450" />
                Cronograma de Ativação da Economia
              </h3>

              {/* Vertical timeline layout wrapper */}
              <div className="relative pl-7 space-y-10 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-white/10">
                {project.historico.map((log, idx) => (
                  <div key={idx} className="relative text-left">
                    
                    {/* Bullet marker */}
                    <span className={`absolute -left-[28px] top-1.5 w-3.5 h-3.5 rounded-full border-2 bg-slate-950 transition-all ${
                      log.status === 'concluido' 
                        ? 'border-emerald-500 ring-4 ring-emerald-500/10'
                        : log.status === 'andamento'
                          ? 'border-amber-500 ring-4 ring-amber-500/10 animate-pulse'
                          : 'border-white/10'
                    }`} />

                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h4 className={`text-sm font-bold ${log.status === 'concluido' ? 'text-white' : 'text-amber-400 font-extrabold'}`}>
                          {log.titulo}
                        </h4>
                        <div className="flex items-center gap-1.5 text-white/30 font-mono text-[10px]">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>{log.data}</span>
                        </div>
                      </div>

                      <p className="text-white/40 font-sans font-light text-xs leading-relaxed">
                        {log.descricao}
                      </p>

                      {/* Engineering custom feedbacks notes */}
                      {log.comentarioEng && (
                        <div className="bg-slate-950/60 border border-white/5 rounded-2xl p-4 text-xs text-amber-300 italic font-mono flex items-start gap-3">
                          <AlertCircle className="h-4.5 w-4.5 text-amber-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold text-white/80 block not-italic font-sans text-[10px] uppercase tracking-wider mb-2">Comentário Técnico do seu Engenheiro Executivo:</span>
                            {log.comentarioEng}
                          </div>
                        </div>
                      )}
                    </div>

                  </div>
                ))}
              </div>

            </div>

          </div>
        ) : (
          <div className="text-center py-20 text-white/30 border border-dashed border-white/10 rounded-3xl bg-white/[0.01] max-w-xl mx-auto space-y-4">
            <AlertCircle className="h-10 w-10 text-amber-400 mx-auto" />
            <div>
              <p className="text-white text-base font-bold">Nenhum protocolo solar rastreado</p>
              <p className="text-white/30 text-xs mt-2 font-light">Digite seu código comercial (por exemplo, RD-SOLAR-0931) acima para acompanhar a entrega física de seus painéis e vistoria final.</p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
