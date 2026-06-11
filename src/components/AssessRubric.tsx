import React from 'react';
import { Award, Library, Users, ShieldCheck } from 'lucide-react';

export default function AssessRubric() {
  const rubrics = [
    {
      title: 'Identidad como Renaciente',
      icon: Users,
      initial: 'Muestra indiferencia hacia su herencia cultural, sus apellidos tradicionales o la historia del resguardo.',
      desarrollo: 'Reconoce de forma pasiva su pertenencia al pueblo Pasto, pero no asume un rol activo en la memoria.',
      consolidado: 'Se auto-reconoce con orgullo como renaciente, defendiendo activamente el legado de los recuperadores.',
      destacado: 'Asume postura de liderazgo intelectual, promoviendo la armonía y la descolonización del caminar.',
    },
    {
      title: 'Uso de la Lengua Pasto',
      icon: Library,
      initial: 'Desconoce o distorsiona los vocablos de la lengua, utilizándolos fuera de su contexto espiritual.',
      desarrollo: 'Emplea los vocablos de la lengua únicamente durante las actividades del aula con asistencia.',
      consolidado: 'Usa correctamente el vocabulario ancestral (Kerpuel, Chaupi, Anku Tupue) en sus canciones o cuentos.',
      destacado: 'Incorpora de forma fluida y respetuosa la palabra recuperada en su comunicación, respetando las restricciones.',
    },
    {
      title: 'Vínculo con el Fogón',
      icon: ShieldCheck,
      iconColor: 'bg-orange-500/10 text-orange-600',
      initial: 'No establece canales de comunicación con sus familiares mayores para indagar tradiciones.',
      desarrollo: 'Dialoga esporádicamente de leyendas con abuelos, pero no los teje en su chagra escolar.',
      consolidado: 'Realiza entrevistas grabadas de forma reflexiva, valorando la oralidad como fuente sagrada.',
      destacado: 'Teje de manera profunda las narrativas orales de mayores con sus proyectos, demostrando respeto primordial.',
    }
  ];

  return (
    <div className="bg-surface-container border border-stone-gray/20 rounded-2xl p-5 shadow-sm space-y-4">
      <div className="flex items-center gap-2 mb-2 border-b border-stone-gray/10 pb-3">
        <Award className="w-5 h-5 text-deep-moss" />
        <div>
          <h4 className="font-serif text-base font-bold text-on-surface">Minga de Valoración Propia y Colectiva</h4>
          <span className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider block">Autoevaluación Etnoeducativa</span>
        </div>
      </div>

      <p className="font-sans text-xs text-on-surface-variant leading-relaxed mb-4">
        La evaluación andina es cualitativa y busca fortalecer el tejido de la comunidad. Con este cuadro, autoevalúa en qué etapa de tu camino te encuentras:
      </p>

      <div className="space-y-4">
        {rubrics.map((r, idx) => {
          const Icon = r.icon;
          return (
            <div key={idx} className="bg-surface rounded-xl p-4 border border-stone-gray/10 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded bg-deep-moss/10 text-deep-moss">
                  <Icon className="w-4 h-4 stroke-[2.5]" />
                </div>
                <h5 className="font-serif text-xs font-bold text-on-surface">{r.title}</h5>
              </div>

              {/* Grid of tiers */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-[11px] leading-relaxed">
                <div className="p-2 bg-stone-gray/5 rounded border border-stone-gray/10">
                  <strong className="text-[9px] uppercase tracking-wide text-stone-gray block mb-1">Inicial</strong>
                  <span className="text-on-surface-variant">{r.initial}</span>
                </div>
                <div className="p-2 bg-orange-500/5 rounded border border-orange-500/15">
                  <strong className="text-[9px] uppercase tracking-wide text-orange-600 block mb-1">En Desarrollo</strong>
                  <span className="text-on-surface-variant">{r.desarrollo}</span>
                </div>
                <div className="p-2 bg-deep-moss/5 rounded border border-deep-moss/15">
                  <strong className="text-[9px] uppercase tracking-wide text-deep-moss block mb-1">Consolidado</strong>
                  <span className="text-on-surface-variant">{r.consolidado}</span>
                </div>
                <div className="p-2 bg-terracotta-ochre/10 rounded border border-terracotta-ochre/25">
                  <strong className="text-[9px] uppercase tracking-wide text-terracotta-ochre block mb-1">Pensamiento Mayor</strong>
                  <span className="text-on-surface">{r.destacado}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
