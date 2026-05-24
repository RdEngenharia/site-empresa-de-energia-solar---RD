/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Concessionaria, PortfolioItem, SolicitacaoHomologacao } from './types';

export const CONCESSIONARIAS: Concessionaria[] = [
  {
    id: 'cemig',
    nome: 'Cemig Distribuição S.A.',
    sigla: 'CEMIG',
    estado: 'MG',
    regiao: 'Sudeste',
    suportaUrbano: true,
    suportaRural: true,
    vistoriasRapidas: false,
    tempoMedioParecerMicroDays: 12,
    tempoMedioParecerMiniDays: 25,
    taxaHomologacaoEstimadaKwp: 1.05, // Used as Tariff Value for calculations
    taxaBaseEng: 4000, // Capital cost model base for small systems
  },
  {
    id: 'enel_sp',
    nome: 'Enel Distribuição São Paulo',
    sigla: 'ENEL SP',
    estado: 'SP',
    regiao: 'Sudeste',
    suportaUrbano: true,
    suportaRural: false,
    vistoriasRapidas: true,
    tempoMedioParecerMicroDays: 10,
    tempoMedioParecerMiniDays: 20,
    taxaHomologacaoEstimadaKwp: 0.92, // Average kWh tariff including taxes
    taxaBaseEng: 3600,
  },
  {
    id: 'cpfl_paulista',
    nome: 'Companhia Paulista de Força e Luz',
    sigla: 'CPFL Paulista',
    estado: 'SP',
    regiao: 'Sudeste',
    suportaUrbano: true,
    suportaRural: true,
    vistoriasRapidas: true,
    tempoMedioParecerMicroDays: 12,
    tempoMedioParecerMiniDays: 22,
    taxaHomologacaoEstimadaKwp: 0.95, // Tariff Value
    taxaBaseEng: 3800,
  },
  {
    id: 'coelba',
    nome: 'Neoenergia Coelba S.A.',
    sigla: 'COELBA',
    estado: 'BA',
    regiao: 'Nordeste',
    suportaUrbano: true,
    suportaRural: true,
    vistoriasRapidas: false,
    tempoMedioParecerMicroDays: 14,
    tempoMedioParecerMiniDays: 28,
    taxaHomologacaoEstimadaKwp: 0.98, // Tariff Value
    taxaBaseEng: 3500,
  },
  {
    id: 'copel',
    nome: 'Copel Distribuição S.A.',
    sigla: 'COPEL',
    estado: 'PR',
    regiao: 'Sul',
    suportaUrbano: true,
    suportaRural: true,
    vistoriasRapidas: true,
    tempoMedioParecerMicroDays: 8,
    tempoMedioParecerMiniDays: 18,
    taxaHomologacaoEstimadaKwp: 0.88, // Tariff Value
    taxaBaseEng: 3400,
  },
  {
    id: 'celesc',
    nome: 'Celesc Distribuição S.A.',
    sigla: 'CELESC',
    estado: 'SC',
    regiao: 'Sul',
    suportaUrbano: true,
    suportaRural: true,
    vistoriasRapidas: true,
    tempoMedioParecerMicroDays: 10,
    tempoMedioParecerMiniDays: 22,
    taxaHomologacaoEstimadaKwp: 0.85, // Tariff Value
    taxaBaseEng: 3400,
  },
  {
    id: 'enel_rj',
    nome: 'Enel Distribuição Rio de Janeiro',
    sigla: 'ENEL RJ',
    estado: 'RJ',
    regiao: 'Sudeste',
    suportaUrbano: true,
    suportaRural: true,
    vistoriasRapidas: false,
    tempoMedioParecerMicroDays: 14,
    tempoMedioParecerMiniDays: 28,
    taxaHomologacaoEstimadaKwp: 1.02, // Tariff Value
    taxaBaseEng: 4200,
  },
  {
    id: 'light',
    nome: 'Light Serviços de Eletricidade S.A.',
    sigla: 'LIGHT',
    estado: 'RJ',
    regiao: 'Sudeste',
    suportaUrbano: true,
    suportaRural: false,
    vistoriasRapidas: false,
    tempoMedioParecerMicroDays: 14,
    tempoMedioParecerMiniDays: 28,
    taxaHomologacaoEstimadaKwp: 1.05, // Tariff Value
    taxaBaseEng: 4300,
  },
  {
    id: 'equatorial_pa',
    nome: 'Equatorial Pará Distribuidora',
    sigla: 'EQUATORIAL PA',
    estado: 'PA',
    regiao: 'Norte',
    suportaUrbano: true,
    suportaRural: true,
    vistoriasRapidas: false,
    tempoMedioParecerMicroDays: 14,
    tempoMedioParecerMiniDays: 28,
    taxaHomologacaoEstimadaKwp: 1.12, // Tariff Value
    taxaBaseEng: 4500,
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'port-1',
    titulo: 'Economia Gigante de R$ 3.800/mês para R$ 150/mês',
    cliente: 'Panificadora Delícia de Lavras',
    localizacao: 'Lavras - MG',
    capacidadeKwp: 35,
    tipo: 'Comercial',
    concessionaria: 'CEMIG',
    ano: 2026,
    tempoHomologacaoDias: 43800, // represents yearly savings R$ 43.800
    imagemUrl: 'https://images.unsplash.com/photo-1542332213-9b5a5a3fda35?auto=format&fit=crop&q=80&w=1200',
    descricao: 'Reduzimos de imediato a conta de energia altíssima dessa padaria clássica. Com 58 painéis solares sobre o telhado industrial e inversor inteligente, o proprietário agora reinveste o dinheiro antes desperdiçado com a distribuidora em expansão do seu próprio negócio.',
    statusConexao: 'Conectado e Homologado'
  },
  {
    id: 'port-2',
    titulo: 'De R$ 1.200/mês para Taxa Mínima de R$ 85/mês',
    cliente: 'Residência Família Moreira',
    localizacao: ' Ribeirão Preto - SP',
    capacidadeKwp: 12,
    tipo: 'Residencial',
    concessionaria: 'CPFL Paulista',
    ano: 2025,
    tempoHomologacaoDias: 13380, // represents yearly savings R$ 13.380
    imagemUrl: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&q=80&w=1200',
    descricao: 'A conta de luz vinha tirando o sono da família devido ao uso constante de condicionadores de ar para o calor do interior paulista. Com a instalação do nosso sistema fotovoltaico premium da RD Solar, o custo caiu drasticamente para a taxa de iluminação pública.',
    statusConexao: 'Medidor Trocado'
  },
  {
    id: 'port-3',
    titulo: 'Investimento de R$ 15.000/média com Payback de 3 anos',
    cliente: 'Sítio Recanto Feliz',
    localizacao: 'Feira de Santana - BA',
    capacidadeKwp: 18,
    tipo: 'Rural',
    concessionaria: 'COELBA',
    ano: 2026,
    tempoHomologacaoDias: 21500, // represents yearly savings R$ 21.500
    imagemUrl: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=1200',
    descricao: 'O bombeamento de água e irrigação de lavoura geravam custos que sufocavam o agricultor. Implementamos uma usina solar inteligente em solo conectada à COELBA que eliminou 95% do custo mensal e protegeu a safra contra secas.',
    statusConexao: 'Conectado e Homologado'
  },
  {
    id: 'port-4',
    titulo: 'Conta de R$ 12.500/mês desabou para R$ 680/mês',
    cliente: 'Centro Clínico Odontológico',
    localizacao: 'Sorocaba - SP',
    capacidadeKwp: 72,
    tipo: 'Comercial',
    concessionaria: 'CPFL Paulista',
    ano: 2026,
    tempoHomologacaoDias: 141840, // represents yearly savings R$ 141.840
    imagemUrl: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=1200',
    descricao: 'Clínica médica com alto uso de autoclaves, iluminação fria e climatização 24h. O projeto fotovoltaico da RD Solar gerou independência tarifária total e aumentou a margem de lucros do consultório de forma imediata.',
    statusConexao: 'Conectado e Homologado'
  },
  {
    id: 'port-5',
    titulo: 'Indústria imunizada contra aumentos abusivos de tarifa',
    cliente: 'Metalúrgica Aliança',
    localizacao: 'Contagem - MG',
    capacidadeKwp: 150,
    tipo: 'Industrial',
    concessionaria: 'CEMIG',
    ano: 2025,
    tempoHomologacaoDias: 184200, // represents yearly savings R$ 184.200
    imagemUrl: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=1200',
    descricao: 'Solução solar de minigeração para telhado industrial de alta resistência. Proteção garantida contra flutuações tarifárias e custos elevados de demanda de ponta com a CEMIG. Retorno integral acelerado.',
    statusConexao: 'Parecer Emitido'
  }
];

export const CLIENT_PROTOCOLS_DEFAULT: SolicitacaoHomologacao[] = [
  {
    id: 'RD-SOLAR-0931',
    dataCriacao: '25/05/2026',
    integradorNome: 'Eduardo Santos',
    integradorEmpresa: 'RD Solar Matriz',
    integradorCelular: '(11) 99131-7853',
    clienteNome: 'Marcos de Souza Silveira',
    clienteCidade: 'Lavras - MG',
    concessionariaId: 'cemig',
    unidadeConsumidora: '304918231',
    potenciaKwp: 8.4,
    tipoProjeto: 'Residencial',
    modeloInversor: 'Growatt 80000TL-X Smart',
    marcaModulos: '14 Painéis Jinko Solar N-Type 610W',
    statusAtual: 'vistoria_realizada', // We will map these in UI as project tracker states
    documentosEnviados: ['Layout_Telhado_Simulado.pdf', 'Contrato_Energia_Solar.pdf', 'Proposta_Tecnico_Comercial.pdf'],
    historico: [
      {
        titulo: 'Vistoria e Instalação do Novo Medidor',
        descricao: 'Equipe técnica da CEMIG aprovou a vistoria física pós-instalação da usina solar e efetuou a instalação física do medidor bidirecional.',
        data: '24/05/2026 14:00',
        status: 'concluido',
        icone: 'ClipboardCheck',
        comentarioEng: 'A usina de energia está liberada! A partir de hoje, sua conta de energia cara de R$ 940/mês está oficialmente reduzida para a taxa mínima de R$ 85/mês. Parabéns!'
      },
      {
        titulo: 'Instalação Física das Placas e Sistema',
        descricao: 'Nossos engenheiros e instaladores credenciados RD Solar fixaram a estrutura de alumínio no telhado e ligaram o inversor grid-tie.',
        data: '18/05/2026 10:30',
        status: 'concluido',
        icone: 'Hammer'
      },
      {
        titulo: 'Entrega dos Equipamentos no seu Endereço',
        descricao: 'A carga completa de painéis e inversores de última geração chegou com segurança na residência do cliente.',
        data: '12/05/2026 09:00',
        status: 'concluido',
        icone: 'Truck'
      },
      {
        titulo: 'Análise Documental e Parecer Aprovado',
        descricao: 'O projeto elétrico foi enviado no portal digital da distribuidora e obteve o parecer de acesso devidamente aceito.',
        data: '08/05/2026 16:00',
        status: 'concluido',
        icone: 'FileCheck'
      }
    ]
  },
  {
    id: 'RD-SOLAR-3942',
    dataCriacao: '20/05/2026',
    integradorNome: 'Juliana Ferreira',
    integradorEmpresa: 'RD Solar Franquia',
    integradorCelular: '(73) 99131-7853',
    clienteNome: 'Supermercado Nova Esperança',
    clienteCidade: 'Eunápolis - BA',
    concessionariaId: 'coelba',
    unidadeConsumidora: '908271360',
    potenciaKwp: 32.5,
    tipoProjeto: 'Comercial',
    modeloInversor: 'Deye 30kW Trifásico',
    marcaModulos: '54 Painéis Canadian Solar 600W',
    statusAtual: 'analise_documental',
    documentosEnviados: ['Orcamento_Aprovado.pdf', 'Desenho_Tecnico_Estrutura.pdf'],
    historico: [
      {
        titulo: 'Aprovação de Engenharia & Projeto Elétrico',
        descricao: 'Nosso corpo de engenheiros eletricistas está desenhando os diagramas técnicos e solicitando aprovação da COELBA.',
        data: '21/05/2026 11:00',
        status: 'andamento',
        icone: 'Cpu',
        comentarioEng: 'Os painéis solares já foram separados no nosso estoque logístico. O processo de envio e aprovação transcorre conforme previsto, sem nenhuma burocracia.'
      }
    ]
  }
];
