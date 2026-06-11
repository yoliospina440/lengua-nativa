import React from 'react';
import { Mountain, Info } from 'lucide-react';
// @ts-ignore
import pastoPortrait from '../assets/images/indigenous_pasto_portrait_1781220016082.jpg';

interface HeaderProps {
  onOpenInfo: () => void;
}

export default function Header({ onOpenInfo }: HeaderProps) {
  return (
    <header className="flex justify-between items-center px-5 py-3 w-full sticky top-0 z-50 bg-surface/90 backdrop-blur-md border-b border-surface-container-high transition-colors">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-hídrico-blue flex items-center justify-center overflow-hidden border border-stone-gray/30">
          <img
            alt="Perfil del Renaciente"
            className="w-full h-full object-cover"
            src={pastoPortrait}
            referrerPolicy="no-referrer"
          />
        </div>
        <div>
          <h1 className="font-serif text-2xl font-bold text-deep-moss tracking-tight leading-none">Inamku</h1>
          <span className="text-[10px] font-mono text-on-surface-variant tracking-wider uppercase">Pueblo de los Pastos</span>
        </div>
      </div>
      
      <div className="flex items-center gap-1">
        <button
          onClick={onOpenInfo}
          className="p-2 rounded-full text-stone-gray hover:bg-surface-container active:scale-95 transition-all"
          title="Sobre este saber"
          id="btn-info-about"
        >
          <Info className="w-5 h-5" />
        </button>
        <button
          className="p-2 rounded-full text-primary hover:bg-surface-container-low active:scale-95 transition-all"
          title="Cerro Tutelar"
          id="btn-mountain-tutelar"
        >
          <Mountain className="w-5 h-5 text-deep-moss" />
        </button>
      </div>
    </header>
  );
}
