import React, { useState } from 'react';
import { SaberItem } from '../types';
import { MapPin, Smile, BookOpen, Users, HelpCircle, CheckCircle, Volume2 } from 'lucide-react';

interface KnowledgeCardProps {
  key?: string | number;
  item: SaberItem;
  isCompleted: boolean;
  onComplete: (id: string, answer: string) => void;
  savedAnswer?: string;
}

export default function KnowledgeCard({ item, isCompleted, onComplete, savedAnswer }: KnowledgeCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [typedAnswer, setTypedAnswer] = useState(savedAnswer || '');

  // Map categories to modern visual indicators
  const getCategoryConfig = (category: string) => {
    switch (category) {
      case 'toponimia':
        return {
          icon: MapPin,
          bgColor: 'bg-paramo-olive/10',
          textColor: 'text-paramo-olive',
          label: 'Toponimia',
        };
      case 'antroponimia':
        return {
          icon: Smile,
          bgColor: 'bg-terracotta-ochre/10',
          textColor: 'text-terracotta-ochre',
          label: 'Antroponimia',
        };
      case 'mitos':
        return {
          icon: BookOpen,
          bgColor: 'bg-deep-moss/10',
          textColor: 'text-deep-moss',
          label: 'Mito',
        };
      case 'circulo':
        return {
          icon: Users,
          bgColor: 'bg-earth-dust/10',
          textColor: 'text-earth-dust',
          label: 'Círculo de la Palabra',
        };
      default:
        return {
          icon: HelpCircle,
          bgColor: 'bg-stone-gray/10',
          textColor: 'text-stone-gray',
          label: 'Vocablo',
        };
    }
  };

  const config = getCategoryConfig(item.category);
  const IconComponent = config.icon;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (typedAnswer.trim()) {
      onComplete(item.id, typedAnswer.trim());
      setIsOpen(false);
    }
  };

  return (
    <>
      <div
        onClick={() => setIsOpen(true)}
        id={`saber-card-${item.id}`}
        className="group relative bg-surface-container-low border border-stone-gray/20 hover:border-deep-moss hover:bg-surface-container-high hover:shadow-md rounded-2xl p-4 flex flex-col justify-between gap-4 cursor-pointer transition-all duration-350 active:scale-[0.98]"
      >
        {isCompleted && (
          <span className="absolute top-3 right-3 flex items-center gap-1 bg-deep-moss/10 text-deep-moss text-[10px] uppercase font-mono px-2 py-0.5 rounded-full font-bold">
            <CheckCircle className="w-3 h-3" />
            <span>Recorrido</span>
          </span>
        )}

        <div className="flex flex-col gap-3">
          {/* Header icon */}
          <div className={`w-11 h-11 rounded-xl ${config.bgColor} flex items-center justify-center ${config.textColor} group-hover:scale-110 transition-all duration-350 shadow-inner`}>
            <IconComponent className="w-5 h-5 stroke-[2.5]" />
          </div>

          <div>
            <span className="font-mono text-[10px] tracking-wider uppercase text-on-surface-variant/80">
              {config.label} {item.morfema && `· morfológico: ${item.morfema}`}
            </span>
            <h4 className="font-serif text-lg font-bold text-on-surface leading-snug mt-1 group-hover:text-deep-moss transition-colors">
              {item.word}
            </h4>
            <p className="font-sans text-xs text-on-surface-variant font-medium mt-1 leading-relaxed line-clamp-2">
              {item.meaning}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between text-stone-gray">
          <span className="font-mono text-[10px] tracking-wider uppercase bg-surface px-2 py-0.5 rounded border border-stone-gray/10 group-hover:border-stone-gray/30">
            Explorar
          </span>
          <span className="font-mono text-xs font-bold leading-none select-none group-hover:translate-x-1 transition-transform">
            →
          </span>
        </div>
      </div>

      {/* Exquisite Ancestral Detail Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/40 backdrop-blur-sm animate-fade-in">
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-surface rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto border border-stone-gray/30 p-6 shadow-2xl flex flex-col gap-4"
          >
            {/* Modal Header */}
            <div className="flex justify-between items-start">
              <div>
                <span className="inline-block font-mono text-[10px] tracking-wider uppercase text-stone-gray bg-surface-container px-2 py-1 rounded border border-stone-gray/10">
                  Saber Ancestral · {config.label}
                </span>
                <h3 className="font-serif text-2xl font-bold text-on-surface mt-2 flex items-center gap-2">
                  {item.word}
                  {item.soundTag && (
                    <button
                      className="p-1 rounded-full hover:bg-surface-container text-deep-moss"
                      title="Pronunciación guiada"
                    >
                      <Volume2 className="w-4 h-4 cursor-pointer" />
                    </button>
                  )}
                </h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant text-lg font-bold w-8 h-8 flex items-center justify-center active:scale-90 transition-all border border-stone-gray/10"
              >
                ✕
              </button>
            </div>

            {/* Meanings */}
            <div className="border-t border-b border-stone-gray/20 py-4 flex flex-col gap-3">
              <div>
                <span className="text-[10px] font-mono uppercase text-on-surface-variant font-bold tracking-wider">
                  Traducción y Significado:
                </span>
                <p className="font-serif text-lg italic text-deep-moss font-semibold mt-1">
                  {item.meaning}
                </p>
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase text-on-surface-variant font-bold tracking-wider">
                  Sabiduría del Territorio:
                </span>
                <p className="font-sans text-sm text-on-surface leading-relaxed mt-1">
                  {item.details}
                </p>
              </div>

              <div className="p-3 bg-surface-container rounded-xl border-l-4 border-terracotta-ochre">
                <span className="text-[10px] font-mono uppercase text-terracotta-ochre font-bold tracking-wider">
                  Contexto Cosmológico:
                </span>
                <p className="font-sans text-xs text-on-surface-variant leading-relaxed mt-0.5">
                  {item.context}
                </p>
              </div>
            </div>

            {/* Caminando la Palabra Interactive Action */}
            <div className="bg-surface-container-low/80 p-4 rounded-xl border border-stone-gray/20 flex flex-col gap-3">
              <div className="flex items-center gap-1.5">
                <span className="text-terracotta-ochre">🌾</span>
                <h5 className="font-serif text-sm font-bold text-on-surface">
                  Caminando la Palabra (Actividad)
                </h5>
              </div>
              <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                {item.exercisePrompt}
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-2 mt-1">
                <textarea
                  value={typedAnswer}
                  onChange={(e) => setTypedAnswer(e.target.value)}
                  placeholder="Escribe aquí tu respuesta, reflexión o el saber compartido por tus abuelos..."
                  rows={3}
                  className="w-full text-xs p-2.5 bg-surface rounded-lg border border-stone-gray/30 focus:outline-none focus:ring-1 focus:ring-deep-moss focus:border-deep-moss text-on-surface bg-surface"
                  required
                />
                <button
                  type="submit"
                  className="bg-deep-moss text-white px-4 py-2 rounded-lg text-xs font-bold self-end hover:bg-opacity-90 active:scale-95 transition-all shadow-sm"
                  id={`submit-answer-${item.id}`}
                >
                  {isCompleted ? 'Actualizar mi camino' : 'Tejer mi palabra (Completar)'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
