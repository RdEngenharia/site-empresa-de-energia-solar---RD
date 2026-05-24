import React, { useState } from 'react';
import { CONCESSIONARIAS } from '../data';
import { TipoProjeto, SolicitacaoHomologacao, EtapaHistorico } from '../types';
import { 
  FileSignature, User, MapPin, Cpu, FileUp, CheckCircle, ArrowLeft, ArrowRight,
  Sparkles, ClipboardList, Trash2, ShieldCheck, Check, Zap, Wallet
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface RequestFormProps {
  initialData: { concessionariaId: string; potenciaKwp: number; tipo: TipoProjeto } | null;
  onSubmitSuccess: (protocolId: string) => void;
}

export default function RequestForm({ initialData, onSubmitSuccess }: RequestFormProps) {
  // Wizard state: 1, 2, 3, 4
  const [step, setStep] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [generatedProtocol, setGeneratedProtocol] = useState<string | null>(null);

  // Form states
  const [clienteNome, setClienteNome] = useState('');
  const [clienteCelular, setClienteCelular] = useState('');
  const [clienteEmail, setClienteEmail] = useState('');
  const [clienteCidade, setClienteCidade] = useState('');
  const [concessionariaId, setConcessionariaId] = useState(initialData?.concessionariaId || CONCESSIONARIAS[0].id);
  const [tipoProjeto, setTipoProjeto] = useState<TipoProjeto>(initialData?.tipo || 'Residencial');
  
  // Estimate monthly spending
  const [gastoMensal, setGastoMensal] = useState<string>('');

  // Filestate
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; size: string; progress: number }[]>([]);
  const [isDragOver, setIsDragOver] = useState<boolean>(false);

  // Handle mock file uploads
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const files = Array.from(e.target.files) as File[];
      addMockFiles(files);
    }
  };

  const addMockFiles = (files: File[]) => {
    const newFiles = files.map(file => {
      const kbSize = (file.size / 1024).toFixed(1) + ' KB';
      return { name: file.name, size: kbSize, progress: 0 };
    });

    setUploadedFiles(prev => [...prev, ...newFiles]);

    // Simulate progress upload bar loading
    newFiles.forEach((file) => {
      let currentProgress = 0;
      const interval = setInterval(() => {
        currentProgress += 10;
        setUploadedFiles(prev => {
          return prev.map(f => {
            if (f.name === file.name) {
              return { ...f, progress: Math.min(currentProgress, 100) };
            }
            return f;
          });
        });
        if (currentProgress >= 100) {
          clearInterval(interval);
        }
      }, 150);
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const files = Array.from(e.dataTransfer.files) as File[];
      addMockFiles(files);
    }
  };

  const removeFile = (name: string) => {
    setUploadedFiles(prev => prev.filter(f => f.name !== name));
  };

  // Submit complete request
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Form confirmation simulation
    setTimeout(() => {
      // Generate a unique random tracking protocol ID
      const randomId = Math.floor(1000 + Math.random() * 9000);
      const protocol = `RD-SOLAR-${randomId}`;

      const now = new Date();
      const formatedDate = now.toLocaleDateString('pt-BR') + ' ' + now.toLocaleTimeString('pt-BR').substring(0, 5);

      const historicoInicial: EtapaHistorico[] = [
        {
          titulo: 'Análise de Viabilidade Técnica Iniciada',
          descricao: 'Nossa equipe de engenharia e consultores comerciais iniciou o estudo técnico para o seu endereço.',
          data: formatedDate,
          status: 'andamento',
          icone: 'Search',
          comentarioEng: `Olá, ${clienteNome}! Já recebemos seus dados de consumo. Estamos simulando a melhor disposição dos painéis no seu telhado e calculando os detalhes técnicos do seu retorno financeiro. Em breve lhe enviaremos a proposta comercial por WhatsApp!`
        }
      ];

      // Keep type compatibility with SolicitacaoHomologacao interface
      const novaSolicitacao: SolicitacaoHomologacao = {
        id: protocol,
        dataCriacao: now.toLocaleDateString('pt-BR'),
        integradorNome: clienteCelular, // Save mobile here to reuse safely
        integradorEmpresa: 'Orçamento via Simulador',
        integradorCelular: clienteCelular,
        clienteNome: clienteNome,
        clienteCidade: clienteCidade,
        concessionariaId: concessionariaId,
        unidadeConsumidora: gastoMensal || '850', // Reused for Bill value
        potenciaKwp: initialData?.potenciaKwp || 5.4,
        tipoProjeto: tipoProjeto,
        modeloInversor: 'Estudo em Elaboração',
        marcaModulos: 'Placas N-Type de Alta Eficiência',
        statusAtual: 'analise_documental', // Mapped state
        historico: historicoInicial,
        documentosEnviados: uploadedFiles.map(f => f.name)
      };

      // Direct local storage persistence binding!
      const stored = localStorage.getItem('rd_homologacoes_custom');
      const currentList: SolicitacaoHomologacao[] = stored ? JSON.parse(stored) : [];
      currentList.unshift(novaSolicitacao);
      localStorage.setItem('rd_homologacoes_custom', JSON.stringify(currentList));

      setGeneratedProtocol(protocol);
      setLoading(false);
      setStep(4);
    }, 1800);
  };

  const nextStep = () => {
    if (step === 1 && (!clienteNome || !clienteCelular || !clienteCidade)) {
      alert('Por favor, preencha seus dados de contato básicos.');
      return;
    }
    if (step === 2 && !gastoMensal) {
      alert('Por favor, preencha a média do seu gasto mensal.');
      return;
    }
    setStep(prev => prev + 1);
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
  };

  return (
    <section id="request-form-section" className="py-24 bg-[#0a0e1a] relative border-t border-slate-900">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Main Card Wrapper */}
        <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl">
          
          {/* Progress Header / Step Indicator */}
          <div className="bg-slate-950 p-6 border-b border-slate-850 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center border border-amber-400/10">
                <FileSignature className="h-5 w-5 text-amber-400" />
              </div>
              <div>
                <h2 className="text-white text-lg font-bold font-sans">Solicitar Estudo de Viabilidade Grátis</h2>
                <p className="text-slate-400 text-xs font-light">Orçamento rápido sob medida focado em redução de custos</p>
              </div>
            </div>

            {/* Stepper bubbles mapping */}
            {step < 4 && (
              <div className="flex items-center gap-2 text-xs font-semibold">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex items-center">
                    <span 
                      className={`w-7 h-7 rounded-full flex items-center justify-center border transition-all ${
                        step === s 
                          ? 'bg-amber-400 border-amber-400 text-slate-950 font-bold' 
                          : step > s 
                            ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' 
                            : 'bg-slate-905 border-slate-800 text-slate-500'
                      }`}
                    >
                      {step > s ? <Check className="h-3.5 w-3.5" /> : s}
                    </span>
                    {s < 3 && <span className={`w-4 h-0.5 ${step > s ? 'bg-emerald-500' : 'bg-slate-800'}`} />}
                  </div>
                ))}
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-10">
            <AnimatePresence mode="wait">
              
              {/* STEP 1: Basic Person info */}
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="border-b border-slate-800 pb-3 mb-5">
                    <h3 className="text-white text-sm font-semibold uppercase font-mono text-amber-400 flex items-center gap-2">
                      <User className="h-4.5 w-4.5" />
                      Passo 1: Seus Dados de Contato
                    </h3>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="cliente-nome-in" className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">Seu Nome Completo</label>
                      <input
                        id="cliente-nome-in"
                        type="text"
                        placeholder="Ex: Carlos Albuquerque"
                        value={clienteNome}
                        onChange={(e) => setClienteNome(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-amber-400 transition-all"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="cliente-celular-in" className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">Celular / WhatsApp (Com DDD)</label>
                      <input
                        id="cliente-celular-in"
                        type="tel"
                        placeholder="Ex: (11) 99999-9999"
                        value={clienteCelular}
                        onChange={(e) => setClienteCelular(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-amber-400 transition-all"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="cliente-email-in" className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">E-mail (Para envio da Proposta PDF)</label>
                      <input
                        id="cliente-email-in"
                        type="email"
                        placeholder="Ex: seuemail@email.com"
                        value={clienteEmail}
                        onChange={(e) => setClienteEmail(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-amber-400 transition-all"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                       <label htmlFor="cliente-cidade-in" className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">Cidade / UF do Imóvel</label>
                      <input
                        id="cliente-cidade-in"
                        type="text"
                        placeholder="Ex: Lavras - MG"
                        value={clienteCidade}
                        onChange={(e) => setClienteCidade(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-amber-400 transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div className="bg-sky-500/5 rounded-xl border border-sky-400/10 p-4 flex gap-3 text-xs text-sky-300">
                    <ShieldCheck className="h-5 w-5 text-sky-400 flex-shrink-0" />
                    <span>
                      Garantimos a segurança absoluta de seus dados particulares de acordo com a LGPD. Eles serão usados exclusivamente para a simulação solar.
                    </span>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: Consumption Details */}
              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="border-b border-slate-800 pb-3 mb-5">
                    <h3 className="text-white text-sm font-semibold uppercase font-mono text-amber-400 flex items-center gap-2">
                      <Wallet className="h-4.5 w-4.5" />
                      Passo 2: Perfil de Consumo do Imóvel
                    </h3>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="gasto-mensal-form" className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">Gasto Médio Mensal em R$</label>
                      <input
                        id="gasto-mensal-form"
                        type="number"
                        placeholder="Escreva ex: 850"
                        value={gastoMensal}
                        onChange={(e) => setGastoMensal(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-amber-400 transition-all font-mono"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="concessionaria-select-form" className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">Concessionária de Energia Local</label>
                      <select
                        id="concessionaria-select-form"
                        value={concessionariaId}
                        onChange={(e) => setConcessionariaId(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-amber-400 transition-all cursor-pointer"
                      >
                        {CONCESSIONARIAS.map((c) => (
                          <option key={c.id} value={c.id}>{c.sigla} - {c.nome} ({c.estado})</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2 sm:col-span-2">
                      <label htmlFor="tipo-projeto-form" className="text-xs font-semibold text-slate-300 uppercase tracking-wider block font-sans">Tipo do Imóvel para Instalação</label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                        {(['Residencial', 'Comercial', 'Industrial', 'Rural'] as TipoProjeto[]).map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setTipoProjeto(t)}
                            className={`py-3 px-2 rounded-xl text-xs font-bold uppercase tracking-wider text-center border transition-all cursor-pointer ${
                              tipoProjeto === t
                                ? 'bg-amber-400/10 border-amber-400 text-amber-400 font-extrabold'
                                : 'bg-slate-950 border-slate-850 text-slate-550'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: Optional Energy Bill File Upload */}
              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="border-b border-slate-800 pb-3 mb-5">
                    <h3 className="text-white text-sm font-semibold uppercase font-mono text-amber-400 flex items-center gap-2">
                      <FileUp className="h-4.5 w-4.5" />
                      Passo 3: Envie sua Conta de Luz (Opcional)
                    </h3>
                  </div>

                  <p className="text-slate-400 text-xs font-light leading-relaxed">
                    Com a imagem ou arquivo da sua conta de luz, nossa engenharia consegue extrair o histórico de consumo real dos últimos 12 meses e identificar se sua rede é Monofásica, Bifásica ou Trifásica. Isso possibilita uma proposta comercial <strong>100% perfeita de viabilidade e investimento</strong>.
                  </p>

                  {/* Drag-and-drop zone container */}
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all relative ${
                      isDragOver
                        ? 'border-amber-400 bg-amber-400/5'
                        : 'border-slate-800 bg-slate-950/40 hover:border-slate-700'
                    }`}
                  >
                    <input
                      id="upload-doc-input"
                      type="file"
                      multiple
                      onChange={handleFileChange}
                      className="hidden"
                    />

                    <div className="flex flex-col items-center justify-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center">
                        <FileUp className="h-6 w-6 text-amber-400 animate-bounce" />
                      </div>
                      <div>
                        <p className="text-white text-sm font-semibold">
                          Arraste e solte uma imagem ou PDF de sua conta de energia aqui
                        </p>
                        <p className="text-slate-500 text-xs mt-1.5 font-light">
                          Suporta arquivos PDF, PNG ou JPG (Max 25MB)
                        </p>
                      </div>
                      <label
                        htmlFor="upload-doc-input"
                        className="px-4 py-2 mt-2 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-350 text-xs font-semibold rounded-lg cursor-pointer hover:text-white transition-all"
                      >
                        Selecionar Arquivo no Computador / Celular
                      </label>
                    </div>
                  </div>

                  {/* List of files being uploaded and simulated */}
                  {uploadedFiles.length > 0 && (
                    <div className="space-y-2.5">
                      <h4 className="text-white text-xs font-bold uppercase tracking-wider">Arquivos anexados:</h4>
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {uploadedFiles.map((file) => (
                          <div
                            key={file.name}
                            className="bg-slate-950 border border-slate-850 rounded-xl p-3 flex items-center justify-between gap-4 text-xs font-mono"
                          >
                            <div className="flex-grow min-w-0">
                              <div className="flex items-center justify-between text-slate-300 font-sans font-medium mb-1">
                                <span className="truncate pr-4">{file.name}</span>
                                <span>{file.size}</span>
                              </div>
                              <div className="w-[100%] bg-slate-900 h-1 rounded-full overflow-hidden">
                                <div 
                                  className="bg-amber-400 h-full rounded-full transition-all" 
                                  style={{ width: `${file.progress}%` }}
                                />
                              </div>
                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              <span className="text-[10px] bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-amber-400">
                                {file.progress}%
                              </span>
                              <button
                                type="button"
                                onClick={() => removeFile(file.name)}
                                className="p-1 px-2 hover:bg-red-500/10 text-slate-550 hover:text-red-400 rounded transition-all cursor-pointer"
                                title="Remover"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* STEP 4: Success Screen */}
              {step === 4 && generatedProtocol && (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8 space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle className="h-8 w-8 text-emerald-400" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-white text-2xl font-bold font-sans">
                      Solicitação Registrada com Sucesso!
                    </h3>
                    <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
                      Nossa equipe técnica começou a elaborar sua simulação de engenharia e orçamento detalhado de equipamentos. Em breve, enviaremos os números definitivos no seu Whatsapp!
                    </p>
                  </div>

                  {/* Protocol Display tag */}
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 max-w-sm mx-auto font-mono">
                    <span className="text-slate-500 text-xs block">PROTOCOLO DE RASTREIO</span>
                    <span className="text-amber-400 text-2xl font-extrabold block mt-2 tracking-widest">{generatedProtocol}</span>
                    <div className="mt-4 pt-4 border-t border-slate-900 flex justify-between items-center text-[11px] text-left">
                      <div>
                        <span className="text-slate-500 block">Cliente</span>
                        <span className="text-white font-sans">{clienteNome || 'Consumidor Exemplo'}</span>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="text-slate-500 block">Cidade</span>
                        <span className="text-white font-bold">{clienteCidade}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-amber-400/5 rounded-xl border border-amber-400/15 p-4 max-w-md mx-auto text-xs text-amber-300 leading-relaxed font-sans flex gap-3 text-left">
                    <Sparkles className="h-5 w-5 text-amber-400 flex-shrink-0" />
                    <div>
                      <span className="font-bold block text-white">Como Acompanhar?</span>
                      Guarde bem o código acima! Você pode inseri-lo a qualquer momento na seção <strong>Acompanhar Instalação</strong> no menu do site para ver as etapas do seu projeto em tempo real!
                    </div>
                  </div>

                  {/* Return to tracker button */}
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => onSubmitSuccess(generatedProtocol)}
                      className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm tracking-wide uppercase transition-all inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-400/10"
                    >
                      Acompanhar Meu Status Agora
                      <ClipboardList className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>

            {/* Action Buttons Nav (Unless Step 4) */}
            {step < 4 && (
              <div className="border-t border-slate-800/80 pt-6 mt-8 flex justify-between items-center">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-5 py-3 rounded-xl border border-slate-850 hover:border-slate-700 hover:text-white transition-all flex items-center gap-1.5 text-xs font-semibold text-slate-400 cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Voltar
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="px-6 py-3 rounded-xl bg-slate-855 border border-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-all flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Avançar
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={loading}
                    className={`px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-slate-950 flex items-center gap-1.5 transition-all ${
                      loading 
                        ? 'bg-amber-400/40 cursor-not-allowed scale-[0.98]' 
                        : 'bg-amber-400 hover:bg-amber-300 cursor-pointer shadow-lg shadow-amber-400/10'
                    }`}
                  >
                    {loading ? 'Preparando Seu Estudo...' : 'Solicitar Meu Orçamento'}
                    <CheckCircle className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}

          </form>

        </div>

      </div>
    </section>
  );
}
