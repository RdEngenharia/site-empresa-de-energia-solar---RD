/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Concessionaria {
  id: string;
  nome: string;
  sigla: string;
  estado: string;
  regiao: string;
  suportaUrbano: boolean;
  suportaRural: boolean;
  vistoriasRapidas: boolean;
  tempoMedioParecerMicroDays: number; // ANEEL standard: 15 days or less
  tempoMedioParecerMiniDays: number;  // ANEEL standard: 30 days or less
  taxaHomologacaoEstimadaKwp: number; // B2B service cost estimator per kWp
  taxaBaseEng: number; // Base fee for engineering documents and sign ART
}

export type TipoProjeto = 'Residencial' | 'Comercial' | 'Industrial' | 'Rural' | 'Usina Solo';

export interface PortfolioItem {
  id: string;
  titulo: string;
  cliente: string;
  localizacao: string;
  capacidadeKwp: number;
  tipo: TipoProjeto;
  concessionaria: string;
  ano: number;
  tempoHomologacaoDias: number;
  imagemUrl: string;
  descricao: string;
  statusConexao: 'Conectado e Homologado' | 'Medidor Trocado' | 'Parecer Emitido';
}

export interface EtapaHistorico {
  titulo: string;
  descricao: string;
  data: string;
  status: 'concluido' | 'andamento' | 'pendente';
  icone: string;
  comentarioEng?: string;
}

export interface SolicitacaoHomologacao {
  id: string; // Protocol (e.g., RD-2026-X9A2)
  dataCriacao: string;
  integradorNome: string;
  integradorEmpresa: string;
  integradorCelular: string;
  clienteNome: string;
  clienteCidade: string;
  concessionariaId: string;
  unidadeConsumidora: string;
  potenciaKwp: number;
  tipoProjeto: TipoProjeto;
  modeloInversor: string;
  marcaModulos: string;
  statusAtual: 'analise_documental' | 'protocolado' | 'parecer_emitido' | 'vistoria_solicitada' | 'vistoria_realizada' | 'aprovado_concluido';
  historico: EtapaHistorico[];
  documentosEnviados: string[];
}

export interface MensagemContato {
  nome: string;
  email: string;
  celular: string;
  mensagem: string;
  concessionaria?: string;
  potenciaKwp?: number;
}
