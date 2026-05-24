/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PORTFOLIO_ITEMS } from '../data';
import { PortfolioItem, TipoProjeto } from '../types';
import { Grid, Eye, ShieldCheck, Sun, Star, ArrowUpRight, Award, Flame, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Portfolio() {
  const [filterType, setFilterType] = useState<string>('Todos');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  const filterOptions = ['Todos', 'Residencial', 'Comercial', 'Industrial', 'Usina Solo'];

  const filteredItems = filterType === 'Todos' 
    ? PORTFOLIO_ITEMS 
    : PORTFOLIO_ITEMS.filter(item => item.tipo === filterType);

  return (
    <section id="portfolio-section" className="py-24 bg-slate-950 relative border-t border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/[0.03] rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Flame className="h-4.5 w-4.5 text-emerald-400 animate-pulse" />
            Cases de Sucesso RD Solar
          </div>
          <h2 className="text-3xl md:text-5xl font-black mb-6">Projetos <span className="text-emerald-400">Homologados</span></h2>
          <p className="text-white/40 text-lg leading-relaxed">
            Consulte subdomínios reais e sistemas em pleno funcionamento homologados sem multas ou taxas de exigência adicionais.
          </p>
          
          <div className="bg-white/[0.02] border border-white/5 rounded-2xl py-4 px-5 mt-6 inline-flex items-center gap-3 text-white/50 text-xs text-left max-w-xl">
            <ShieldCheck className="h-5 w-5 text-emerald-400 flex-shrink-0" />
            <span>
              <strong>Layout Otimizado:</strong> Projetos focados em carregar rápido no celular do cliente final, ideais para obter <strong>alta conversão</strong> em tráfego pago.
            </span>
          </div>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          {filterOptions.map((opt) => (
            <button
              key={opt}
              id={`filter-btn-${opt.toLowerCase().replace(' ', '-')}`}
              onClick={() => setFilterType(opt)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
                filterType === opt
                  ? 'bg-emerald-500 text-slate-950 font-black shadow-lg shadow-emerald-500/20 scale-102'
                  : 'bg-white/5 text-white/65 hover:text-white border border-white/5 hover:bg-white/10'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <motion.div 
          id="portfolio-items-grid"
          layout 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                id={`portfolio-card-${item.id}`}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass-card rounded-[2.5rem] overflow-hidden group hover:border-emerald-500/30 transition-all flex flex-col"
              >
                {/* Image Wrap */}
                <div className="relative aspect-video overflow-hidden bg-slate-950">
                  <img
                    src={item.imagemUrl}
                    alt={item.titulo}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  
                  {/* Badge */}
                  <span className="absolute top-4 left-4 inline-block px-3.5 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/5 text-emerald-400 font-mono text-[10px] uppercase font-bold tracking-widest">
                    {item.tipo}
                  </span>

                  <span className="absolute bottom-4 right-4 inline-block px-3 py-1 rounded-full bg-emerald-500 text-slate-950 font-sans text-[10px] font-black uppercase tracking-wider">
                    {item.statusConexao}
                  </span>
                </div>

                {/* Card Info Content */}
                <div className="p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-mono text-emerald-400 tracking-wider font-bold uppercase">
                      Distribuidora {item.concessionaria} • {item.localizacao}
                    </span>
                    <h3 className="text-white text-xl font-bold font-sans mt-2 group-hover:text-emerald-400 transition-colors leading-snug">
                      {item.titulo}
                    </h3>
                    <p className="text-white/40 text-sm font-light mt-3 leading-relaxed">
                      {item.descricao}
                    </p>
                  </div>

                  {/* Project Details Footer */}
                  <div className="border-t border-white/5 pt-5 mt-6 flex items-center justify-between text-xs font-mono">
                    <div className="flex flex-col gap-1">
                      <span className="text-white/30 text-[10px] uppercase">Potência</span>
                      <span className="text-white font-bold">{item.capacidadeKwp} kWp</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-white/30 text-[10px] uppercase">Aprovação</span>
                      <span className="text-emerald-400 font-bold">{item.tempoHomologacaoDias} dias</span>
                    </div>
                    <button
                      id={`btn-view-${item.id}`}
                      onClick={() => setSelectedProject(item)}
                      className="bg-white/5 border border-white/10 px-4 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest text-white hover:bg-emerald-500 hover:text-slate-950 hover:border-emerald-500 transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      Ver detalhes
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 text-white/40 border border-dashed border-white/10 rounded-3xl bg-white/[0.01]">
            Nenhum projeto encontrado para esta categoria de usina.
          </div>
        )}

        {/* Detail Modal Component */}
        <AnimatePresence>
          {selectedProject && (
            <div id="portfolio-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
              <motion.div
                id="portfolio-modal"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-slate-900 border border-white/10 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative"
              >
                <div className="relative h-60 sm:h-80 w-full overflow-hidden">
                  <img
                    src={selectedProject.imagemUrl}
                    alt={selectedProject.titulo}
                    className="w-full h-full object-cover opacity-70"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                  
                  {/* Close trigger button */}
                  <button
                    id="btn-close-modal"
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-950/90 border border-white/10 text-white/60 hover:text-white hover:scale-105 transition-all cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="text-[10px] font-mono text-emerald-400 uppercase font-black bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                      {selectedProject.tipo}
                    </span>
                    <h3 className="text-white text-2xl font-black mt-3">
                      {selectedProject.titulo}
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  
                  {/* Description Info */}
                  <div>
                    <h4 className="text-white/40 text-[10px] uppercase font-bold tracking-widest font-mono mb-2">Sobre este Projeto</h4>
                    <p className="text-white/80 font-sans font-light text-sm leading-relaxed">
                      {selectedProject.descricao}
                    </p>
                  </div>

                  {/* Metadata Specs Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white/[0.02] border border-white/5 rounded-2xl p-4 text-xs font-mono">
                    <div className="flex flex-col gap-1">
                      <span className="text-white/30 block text-[10px] uppercase">Distribuidora</span>
                      <span className="text-emerald-400 font-bold block">{selectedProject.concessionaria}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-white/30 block text-[10px] uppercase">Potência kWp</span>
                      <span className="text-white font-bold block">{selectedProject.capacidadeKwp} kWp</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-white/30 block text-[10px] uppercase">Status Técnico</span>
                      <span className="text-emerald-400 font-bold block">{selectedProject.statusConexao}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-white/30 block text-[10px] uppercase">Análise & Parecer</span>
                      <span className="text-amber-400 font-bold block">{selectedProject.tempoHomologacaoDias} Dias</span>
                    </div>
                  </div>

                  {/* Integrator Meta */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/5 pt-5 text-sm font-sans font-light">
                    <div>
                      <span className="text-white/30 text-xs block">Cliente Integrador Autorizado</span>
                      <span className="text-white font-semibold block mt-0.5">{selectedProject.cliente}</span>
                    </div>
                    <div className="text-left sm:text-right font-mono text-xs">
                      <span className="text-white/30 block text-[10px] uppercase">Município</span>
                      <span className="text-emerald-400 font-bold block mt-0.5">{selectedProject.localizacao}</span>
                    </div>
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
