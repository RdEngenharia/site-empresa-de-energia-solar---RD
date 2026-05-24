/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sun, Mail, Phone, MapPin, ExternalLink, Calendar, ShieldAlert } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const [logoUrl, setLogoUrl] = useState<string>('');
  const [hasLogo, setHasLogo] = useState(false);

  useEffect(() => {
    // Check multiple directories safely inside public assets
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
  }, []);

  return (
    <footer id="main-footer" className="bg-slate-950 border-t border-white/5 pt-16 pb-10 text-xs font-mono text-white/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            {hasLogo && logoUrl ? (
              <img 
                src={logoUrl} 
                alt="RD Solar logo" 
                className="h-10 md:h-12 w-auto object-contain rounded-lg"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-gradient-to-br from-amber-400 to-orange-400 rounded-xl flex items-center justify-center">
                  <span className="text-slate-950 font-black text-base">RD</span>
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="font-bold text-white text-base">RD Solar</span>
                  <span className="text-[9px] text-amber-400 uppercase tracking-widest font-black">Energia Solar</span>
                </div>
              </div>
            )}
            <p className="text-white/40 font-sans font-light text-xs leading-relaxed max-w-sm">
              Sua equipe parceira para fornecimento, dimensionamento e vendas de sistemas fotovoltaicos de alto padrão. Cuidamos de todo o processo para você economizar.
            </p>
          </div>

          {/* Column 2: Quick navigation Links */}
          <div className="space-y-4">
            <h4 className="text-white text-xs uppercase font-black tracking-widest font-sans">Navegação Expressa</h4>
            <ul className="space-y-2.5 text-white/50 font-sans text-xs">
              <li>
                <button onClick={() => { setActiveTab('inicio'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-amber-400 cursor-pointer transition-colors text-left">
                  Início (Diferenciais)
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('portfolio'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-amber-400 cursor-pointer transition-colors text-left">
                  Cases de Sucesso (Portfólio)
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('simulador'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-amber-400 cursor-pointer transition-colors text-left">
                  Simulador de Placas
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('ajuda'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-amber-400 cursor-pointer transition-colors text-left">
                  Dúvidas Frequentes
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Channels */}
          <div className="space-y-4 font-sans text-xs text-white/50">
            <h4 className="text-white text-xs uppercase font-black tracking-widest font-sans font-mono font-medium">Contatos Comerciais</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-amber-400 flex-shrink-0" />
                <span className="font-mono text-xs">+55 (73) 99131-7853</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-amber-400 flex-shrink-0" />
                <span className="font-mono text-xs text-white/70">contato@rdsolar.com.br</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>Atendimento residencial, rural e comercial.</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Compliance notice seal */}
          <div className="space-y-4">
            <h4 className="text-white text-xs uppercase font-black tracking-widest font-sans">Garantia RD Solar</h4>
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-5 space-y-3 text-[11px] font-sans font-light text-white/50 leading-relaxed">
              <div className="flex items-center gap-2 text-white/80">
                <Calendar className="h-4 w-4 text-amber-400" />
                <span>Durabilidade Superior</span>
              </div>
              <span>
                Módulos de alta durabilidade com performance garantida por mais de 25 anos sob intempéries severas.
              </span>
            </div>
          </div>

        </div>

        {/* Footer Bottom copyright and legal disclosures */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] text-white/20">
          <div>
            &copy; {new Date().getFullYear()} RD Solar. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-4">
            <a href="https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14300.htm" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors flex items-center gap-1">
              Conforme as diretrizes da Lei 14.300
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
