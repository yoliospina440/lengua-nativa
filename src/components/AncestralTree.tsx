import React from 'react';
import { FamilyTree } from '../types';
import { Network, Award, ShieldAlert, Sparkles } from 'lucide-react';

interface AncestralTreeProps {
  treeData: FamilyTree;
  onChangeTree: (updated: Partial<FamilyTree>) => void;
}

export default function AncestralTree({ treeData, onChangeTree }: AncestralTreeProps) {
  const handleInput = (key: keyof FamilyTree, value: string) => {
    onChangeTree({ [key]: value });
  };

  const getSurnamesDetails = (surname: string) => {
    const s = surname.toLowerCase();
    if (s.includes('cuaical')) {
      return 'Cuaical: Origen barbacoano "cua" (pastorear/cuidar rebaño). Estirpe de guardianes de la vida.';
    }
    if (s.includes('colimba')) {
      return 'Colimba: Linaje del sabio Cacique Antonio Colimba. Representa la gobernanza ética y la dignidad de nuestro resguardo.';
    }
    if (s.includes('tarapues')) {
      return 'Tarapues: Apellido ancestral primordial de resistencia comunal de las alta montañas de Cumbal.';
    }
    if (s.includes('puedbueycuay')) {
      return 'Puedbueycuay: Sintetiza "pued" (hierba/pastizal) y "kua-jh" (alimentar/pastorear). Teje herencia de pastoreo.';
    }
    if (s.includes('cuaspud')) {
      return 'Cuaspud: Literal de "cuas" (agua/pantano) y "pued" (hierba), representando la fertilidad del páramo.';
    }
    return null;
  };

  const selfDetails = getSurnamesDetails(treeData.selfLastnames);

  return (
    <div className="bg-surface-container-low border border-stone-gray/20 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-4 border-b border-stone-gray/10 pb-3">
        <Network className="w-5 h-5 text-terracotta-ochre" />
        <div>
          <h4 className="font-serif text-base font-bold text-on-surface">Mi Árbol de Linaje y Resistencia Nominal</h4>
          <span className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider block">Estudio de Antroponimia</span>
        </div>
      </div>

      <p className="font-sans text-xs text-on-surface-variant leading-relaxed mb-6">
        Tu apellido es la huella de una herencia milenaria. Escribe el nombre de tus familiares. Si posees apellidos primordiales de la cultura de los Pastos, el sistema los identificará críticamente.
      </p>

      {/* Structured Family Tree Visualization form */}
      <div className="space-y-4 max-w-lg mx-auto">
        {/* Tier 1: Grandparents heading */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2.5 p-3.5 bg-surface rounded-xl border border-stone-gray/10">
            <span className="text-[9px] font-mono uppercase text-terracotta-ochre font-bold tracking-wider">Rama Paterna</span>
            <input
              type="text"
              placeholder="Abuelo Paterno"
              value={treeData.paternalGrandfather}
              onChange={(e) => handleInput('paternalGrandfather', e.target.value)}
              className="w-full text-xs p-2 bg-surface-container-low border border-stone-gray/20 rounded focus:ring-1 focus:ring-deep-moss focus:outline-none"
              id="tree-pat-gf"
            />
            <input
              type="text"
              placeholder="Abuela Paterna"
              value={treeData.paternalGrandmother}
              onChange={(e) => handleInput('paternalGrandmother', e.target.value)}
              className="w-full text-xs p-2 bg-surface-container-low border border-stone-gray/20 rounded focus:ring-1 focus:ring-deep-moss focus:outline-none"
              id="tree-pat-gm"
            />
          </div>

          <div className="space-y-2.5 p-3.5 bg-surface rounded-xl border border-stone-gray/10">
            <span className="text-[9px] font-mono uppercase text-terracotta-ochre font-bold tracking-wider">Rama Materna</span>
            <input
              type="text"
              placeholder="Abuelo Materno"
              value={treeData.maternalGrandfather}
              onChange={(e) => handleInput('maternalGrandfather', e.target.value)}
              className="w-full text-xs p-2 bg-surface-container-low border border-stone-gray/20 rounded focus:ring-1 focus:ring-deep-moss focus:outline-none"
              id="tree-mat-gf"
            />
            <input
              type="text"
              placeholder="Abuela Materna"
              value={treeData.maternalGrandmother}
              onChange={(e) => handleInput('maternalGrandmother', e.target.value)}
              className="w-full text-xs p-2 bg-surface-container-low border border-stone-gray/20 rounded focus:ring-1 focus:ring-deep-moss focus:outline-none"
              id="tree-mat-gm"
            />
          </div>
        </div>

        {/* Tier 2: Parents heading */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3.5 bg-surface rounded-xl border border-stone-gray/10 space-y-2">
            <span className="text-[9px] font-mono uppercase text-stone-gray font-bold tracking-wider">Padre</span>
            <input
              type="text"
              placeholder="Nombre y Apellidos del Padre"
              value={treeData.father}
              onChange={(e) => handleInput('father', e.target.value)}
              className="w-full text-xs p-2 bg-surface-container-low border border-stone-gray/20 rounded focus:ring-1 focus:ring-deep-moss focus:outline-none"
              id="tree-father"
            />
          </div>

          <div className="p-3.5 bg-surface rounded-xl border border-stone-gray/10 space-y-2">
            <span className="text-[9px] font-mono uppercase text-stone-gray font-bold tracking-wider">Madre</span>
            <input
              type="text"
              placeholder="Nombre y Apellidos de la Madre"
              value={treeData.mother}
              onChange={(e) => handleInput('mother', e.target.value)}
              className="w-full text-xs p-2 bg-surface-container-low border border-stone-gray/20 rounded focus:ring-1 focus:ring-deep-moss focus:outline-none"
              id="tree-mother"
            />
          </div>
        </div>

        {/* Tier 3: Self heading */}
        <div className="p-4 bg-terracotta-ochre/5 border border-terracotta-ochre/25 rounded-2xl space-y-3">
          <span className="text-[9px] font-mono uppercase text-terracotta-ochre font-bold tracking-wider block">Tu Nombre y Apellidos (Renaciente)</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Tu Nombre"
              value={treeData.self}
              onChange={(e) => handleInput('self', e.target.value)}
              className="text-xs p-2.5 bg-surface border border-stone-gray/20 rounded-lg focus:ring-1 focus:ring-deep-moss focus:outline-none text-on-surface"
              id="tree-self-name"
            />
            <input
              type="text"
              placeholder="Tus Apellidos (Ej: Cuaical, Colimba, Puedbueycuay)"
              value={treeData.selfLastnames}
              onChange={(e) => handleInput('selfLastnames', e.target.value)}
              className="text-xs p-2.5 bg-surface border border-stone-gray/20 rounded-lg focus:ring-1 focus:ring-deep-moss focus:outline-none text-on-surface"
              id="tree-self-ln"
            />
          </div>
        </div>

        {/* Antroponimic matching alerts */}
        {selfDetails && (
          <div className="p-3 bg-primary-container/20 text-on-primary-container rounded-xl border border-deep-moss/20 flex gap-2.5 items-start mt-4">
            <Sparkles className="w-5 h-5 text-deep-moss flex-shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] font-mono uppercase font-bold tracking-wider block text-deep-moss">¡Linaje Escuchado por el Territorio!</span>
              <p className="font-sans text-xs leading-relaxed mt-0.5">{selfDetails}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
