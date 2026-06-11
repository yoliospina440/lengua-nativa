import React from 'react';
import { Sparkles, Milestone } from 'lucide-react';

interface ProgressLoaderProps {
  completedCount: number;
  totalCount: number;
  onTabChange?: (tab: string) => void;
}

export default function ProgressLoader({ completedCount, totalCount, onTabChange }: ProgressLoaderProps) {
  // Calculate percentage
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  
  // Outer circle circumference: 2 * PI * r = 2 * 3.14 * 40 = 251.2
  const strokeDasharray = 251.2;
  const strokeDashoffset = strokeDasharray - (strokeDasharray * percentage) / 100;

  return (
    <section className="mb-8 p-5 bg-surface-container/60 rounded-2xl flex flex-col sm:flex-row items-center gap-5 border-l-4 border-terracotta-ochre shadow-sm hover:shadow-md transition-all">
      {/* Dynamic Spiral Sving loading indicator */}
      <div className="relative w-20 h-20 flex-shrink-0">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            className="text-stone-gray/20"
            cx="50"
            cy="50"
            fill="transparent"
            r="40"
            stroke="currentColor"
            strokeWidth="8"
          />
          <circle
            className="text-deep-moss transition-all duration-1000 ease-out"
            cx="50"
            cy="50"
            fill="transparent"
            r="40"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-base font-bold text-deep-moss mt-0.5">{percentage}%</span>
          <span className="text-[8px] font-mono uppercase text-on-surface-variant font-semibold tracking-wide">Espiral</span>
        </div>
      </div>

      <div className="flex-1 text-center sm:text-left">
        <h5 className="font-serif text-[13px] uppercase tracking-wider text-terracotta-ochre font-bold mb-1">
          Tu Espiral de Aprendizaje
        </h5>
        <div className="font-sans text-sm text-on-surface">
          {percentage === 0 ? (
            <p className="text-on-surface-variant leading-relaxed">
              No has iniciado los senderos de la memoria todavía. Haz click en un saber o inicia el <b className="text-deep-moss">fogón interactivo</b> para despertar tu primer vocablo.
            </p>
          ) : percentage < 100 ? (
            <p className="text-on-surface leading-relaxed">
              Has recorrido <b className="text-deep-moss">{completedCount}</b> de los <b className="font-semibold">{totalCount}</b> senderos de la memoria. Falta poco para el encuentro en el fogón mayor.
            </p>
          ) : (
            <p className="text-deep-moss font-semibold animate-pulse leading-relaxed">
              ¡Minga completa! Has despertado todos los {totalCount} vocablos ancestrales validados. Tu espíritu se conecta plenamente con la palabra del territorio.
            </p>
          )}
        </div>
        
        {onTabChange && (
          <div className="flex flex-wrap gap-2 mt-3 justify-center sm:justify-start">
            <button
              onClick={() => onTabChange('saberes')}
              className="inline-flex items-center gap-1.5 text-xs bg-surface border border-stone-gray/20 hover:bg-surface-container text-on-surface px-3 py-1.5 rounded-lg active:scale-95 transition-all"
              id="progress-view-saberes-btn"
            >
              <Milestone className="w-3.5 h-3.5 text-terracotta-ochre" />
              <span>Ver mis desafíos</span>
            </button>
            <button
              onClick={() => onTabChange('bot')}
              className="inline-flex items-center gap-1.5 text-xs bg-primary-container/25 text-on-primary-container hover:bg-primary-container/45 px-3 py-1.5 rounded-lg active:scale-95 transition-all"
              id="progress-start-fogon-btn"
            >
              <Sparkles className="w-3.5 h-3.5 text-deep-moss" />
              <span>Conversar en el fogón</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
