import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import SearchAndFilter from './components/SearchAndFilter';
import ProgressLoader from './components/ProgressLoader';
import KnowledgeCard from './components/KnowledgeCard';
import FogonChat from './components/FogonChat';
import AncestralTree from './components/AncestralTree';
import AssessRubric from './components/AssessRubric';
import { SABERES_DATABASE } from './data';
import { UserProgressState, FamilyTree, SaberItem } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, MapPin, Smile, Eye, Award, Landmark, CheckCircle, Search, Sparkles } from 'lucide-react';

const INITIAL_TREE: FamilyTree = {
  self: '',
  selfLastnames: '',
  father: '',
  mother: '',
  paternalGrandfather: '',
  paternalGrandmother: '',
  maternalGrandfather: '',
  maternalGrandmother: '',
};

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('inicio');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isInfoOpen, setIsInfoOpen] = useState<boolean>(false);

  // User progress and local storage retrieval
  const [progress, setProgress] = useState<UserProgressState>(() => {
    const saved = localStorage.getItem('inamku_progress');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing progress', e);
      }
    }
    return {
      completedIds: [],
      familyTree: INITIAL_TREE,
      customNotes: {},
    };
  });

  // Save to local storage automatically
  useEffect(() => {
    localStorage.setItem('inamku_progress', JSON.stringify(progress));
  }, [progress]);

  const handleCompleteSaber = (id: string, answer: string) => {
    setProgress((prev) => {
      const completed = prev.completedIds.includes(id)
        ? prev.completedIds
        : [...prev.completedIds, id];
      
      return {
        ...prev,
        completedIds: completed,
        customNotes: {
          ...prev.customNotes,
          [id]: answer,
        },
      };
    });
  };

  const handleUpdateTree = (updatedFields: Partial<FamilyTree>) => {
    setProgress((prev) => ({
      ...prev,
      familyTree: {
        ...prev.familyTree,
        ...updatedFields,
      },
    }));
  };

  // Filter items in the database based on search query & selected category
  const filteredSaberes = SABERES_DATABASE.filter((item) => {
    const matchesSearch =
      item.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.morfema && item.morfema.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Calculate local educational metrics
  const totalCorpusCount = SABERES_DATABASE.length;
  const completedCorpusCount = SABERES_DATABASE.filter((item) =>
    progress.completedIds.includes(item.id)
  ).length;

  const iallIndex = totalCorpusCount > 0 ? Math.round((completedCorpusCount / totalCorpusCount) * 100) : 0;

  return (
    <div className="bg-surface text-on-surface min-h-[100dvh] pb-32 flex flex-col font-sans transition-colors relative">
      {/* Absolute faint grain visual texture overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")"
      }}></div>

      <Header onOpenInfo={() => setIsInfoOpen(true)} />

      <main className="flex-1 px-5 py-6 max-w-5xl mx-auto w-full relative z-10">
        <AnimatePresence mode="wait">
          {currentTab === 'inicio' && (
            <motion.div
              key="inicio"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="space-y-6"
            >
              {/* Hero Banner with Decolonial message */}
              <section className="bg-gradient-to-br from-surface-container-low to-surface-container border border-stone-gray/20 rounded-2xl p-5 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-[0.04]">
                  <Landmark className="w-48 h-48 -mr-12 -mt-12 text-on-surface" />
                </div>
                <span className="font-mono text-[10px] tracking-wider uppercase text-terracotta-ochre font-bold bg-terracotta-ochre/15 px-2.5 py-1 rounded border border-terracotta-ochre/20">
                  Pedagogía del Fogón
                </span>
                <h2 className="font-serif text-3xl font-bold text-on-surface mt-3 leading-tight">
                  Camino de la Memoria
                </h2>
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed mt-2 max-w-2xl">
                  Bienvenido, Renaciente. El territorio habla a través de nosotros. Escucha los ecos sagrados del pueblo Pasto (Qwastu) y despierta la palabra dormida.
                </p>
              </section>

              {/* Progress Tracker circular spiral loaders */}
              <ProgressLoader
                completedCount={completedCorpusCount}
                totalCount={totalCorpusCount}
                onTabChange={setCurrentTab}
              />

              {/* Inamku-Bot Call-To-Action Feature Banner Card */}
              <section
                onClick={() => setCurrentTab('bot')}
                id="bot-cta-banner-card"
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-deep-moss to-primary-container p-5 text-white shadow-sm hover:shadow-md cursor-pointer transition-all duration-350"
              >
                <div className="absolute top-0 right-0 p-6 opacity-[0.15] transform translate-x-4 -translate-y-4">
                  <span className="font-serif text-[130px] font-bold leading-none">?</span>
                </div>
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-on-primary-container leading-tight">
                      Conversar con Inamku-Bot
                    </h3>
                    <p className="font-sans text-xs text-white/90 leading-relaxed max-w-lg mt-1">
                      Enciende el fuego sagrado de la palabra. Dialoga con un sabedor etnoeducativo inteligente sobre morfemas, raíces, mitología y apellidos originarios.
                    </p>
                  </div>
                  <button
                    className="bg-secondary-container hover:bg-[#fed176]/90 text-on-secondary-container px-4 py-2.5 rounded-xl font-bold flex items-center justify-center gap-1.5 self-start md:self-center text-xs transition-all active:scale-95 shadow"
                    id="btn-trigger-chat-fogon"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Iniciar fogón</span>
                  </button>
                </div>
              </section>

              {/* Bento Grid Header / search & filters */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-bold text-on-surface">
                    Saberes del Territorio (Minga de Contenidos)
                  </h3>
                  <span className="font-mono text-[10px] tracking-wider uppercase text-stone-gray bg-surface-container px-2.5 py-1 rounded">
                    {filteredSaberes.length} de {totalCorpusCount} Saberes
                  </span>
                </div>

                <SearchAndFilter
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                />

                {/* Grid items */}
                {filteredSaberes.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredSaberes.map((item) => (
                      <KnowledgeCard
                        key={item.id}
                        item={item}
                        isCompleted={progress.completedIds.includes(item.id)}
                        onComplete={handleCompleteSaber}
                        savedAnswer={progress.customNotes[item.id]}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="p-8 bg-surface-container-low text-center rounded-2xl border border-stone-gray/10">
                    <p className="font-mono text-xs text-on-surface-variant font-medium">
                      No encontramos ningún saber que coincida con tus filtros. Prueba reescribiendo o seleccionando "Todo el Territorio".
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {currentTab === 'saberes' && (
            <motion.div
              key="saberes"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="space-y-5"
            >
              <div>
                <h2 className="font-serif text-2xl font-bold text-on-surface">Explorador de Saberes Ancestrales</h2>
                <p className="font-sans text-xs text-on-surface-variant leading-relaxed mt-1">
                  Estudia los morfemas y la resistencia de nuestro pueblo para completar los desafíos "Caminando la Palabra".
                </p>
              </div>

              <SearchAndFilter
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSaberes.map((item) => (
                  <KnowledgeCard
                    key={item.id}
                    item={item}
                    isCompleted={progress.completedIds.includes(item.id)}
                    onComplete={handleCompleteSaber}
                    savedAnswer={progress.customNotes[item.id]}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {currentTab === 'bot' && (
            <motion.div
              key="bot"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="space-y-4"
            >
              <div>
                <h2 className="font-serif text-2xl font-bold text-on-surface">Diálogo en el Fogón Mayor</h2>
                <p className="font-sans text-xs text-on-surface-variant leading-relaxed mt-1">
                  Conversar cura, reaviva la palabra dormida y teje redes de resistencia cultural.
                </p>
              </div>

              <FogonChat
                onCompleteSaber={handleCompleteSaber}
                completedIds={progress.completedIds}
              />
            </motion.div>
          )}

          {currentTab === 'progreso' && (
            <motion.div
              key="progreso"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="space-y-6"
            >
              <div>
                <h2 className="font-serif text-2xl font-bold text-on-surface">Mi Camino y Tejido de Logros</h2>
                <p className="font-sans text-xs text-on-surface-variant leading-relaxed mt-1">
                  Sigue de cerca las métricas de apropiación del saber, el árbol de linaje antroponímico y la rúbrica valorativa.
                </p>
              </div>

              {/* Analytical scores indicators panels */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-surface-container-low border border-stone-gray/20 rounded-2xl text-center">
                  <span className="text-[9px] font-mono uppercase text-stone-gray font-bold tracking-wider">Saberes Despertados</span>
                  <div className="font-serif text-3xl font-bold text-deep-moss mt-1">
                    {completedCorpusCount} <span className="text-sm font-sans text-stone-gray font-normal">/ {totalCorpusCount}</span>
                  </div>
                  <p className="font-sans text-[10px] text-on-surface-variant leading-relaxed mt-1">
                    Vocablos validados integrados a tu memoria.
                  </p>
                </div>

                <div className="p-4 bg-surface-container-low border border-stone-gray/20 rounded-2xl text-center">
                  <span className="text-[9px] font-mono uppercase text-stone-gray font-bold tracking-wider">Índice IALL</span>
                  <div className="font-serif text-3xl font-bold text-terracotta-ochre mt-1">
                    {iallIndex}%
                  </div>
                  <p className="font-sans text-[10px] text-on-surface-variant leading-relaxed mt-1">
                    Índice de Apropiación Lingüística Local calculado por minga.
                  </p>
                </div>

                <div className="p-4 bg-surface-container-low border border-stone-gray/20 rounded-2xl text-center">
                  <span className="text-[9px] font-mono uppercase text-stone-gray font-bold tracking-wider">Mi Linaje Familiar</span>
                  <div className="font-serif text-3xl font-bold text-earth-dust mt-1">
                    {progress.familyTree.selfLastnames ? 'Reconocido' : 'Pendiente'}
                  </div>
                  <p className="font-sans text-[10px] text-on-surface-variant leading-relaxed mt-1">
                    Mapeo activo de antroponimia y resistencia de apellidos.
                  </p>
                </div>
              </div>

              {/* Ancestral pedigree trees */}
              <AncestralTree
                treeData={progress.familyTree}
                onChangeTree={handleUpdateTree}
              />

              {/* Educational rubric assessment tables */}
              <AssessRubric />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Info Authority Modal Credits */}
      {isInfoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/40 backdrop-blur-sm">
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-surface rounded-2xl max-w-lg w-full border border-stone-gray/30 p-6 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono uppercase text-terracotta-ochre font-bold tracking-wider">
                  Autoría, Consentimiento y Soberanía
                </span>
                <h3 className="font-serif text-xl font-bold text-on-surface mt-1">
                  Créditos de Sabiduría Territorial
                </h3>
              </div>
              <button
                onClick={() => setIsInfoOpen(false)}
                className="w-8 h-8 rounded-full border border-stone-gray/10 hover:bg-surface-container flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>

            <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
              De acuerdo a las directrices éticas de no suplantación de la tradición oral, el conocimiento cultural, medicinal, lingüístico e histórico de la lengua Pasto (Qwastu) expuesto en este dinamizador virtual pertenece autónomamente a los investigadores, etnoeducadores y mayores locales de los resguardos:
            </p>

            <div className="space-y-3.5 pt-2 border-t border-stone-gray/15">
              <div className="text-xs">
                <strong className="text-deep-moss">Aldemar Ruano:</strong>
                <p className="text-on-surface-variant">Líder fundamental de la revitalización lingüística que trazó el mapeo cosmológica "Mundo Pastos".</p>
              </div>
              <div className="text-xs">
                <strong className="text-deep-moss">Mamita Lidia Moreno Ortiz:</strong>
                <p className="text-on-surface-variant">Médica tradicional y líder espiritual resguardadora de los ritos de sanación física y del fogón.</p>
              </div>
              <div className="text-xs">
                <strong className="text-deep-moss">Elix Yamith Colimba & Miguel Quilismal:</strong>
                <p className="text-on-surface-variant">Investigadores comunitarios de la resistencia precolombina contra la invasión incaica y el Cacique Karatar.</p>
              </div>
              <div className="text-xs">
                <strong className="text-deep-moss">Consuelo Jackeline Aza Valenzuela:</strong>
                <p className="text-on-surface-variant">Autora científica del corpus "Pa Qwastu: Hablemos Pasto", pilar de la recatalogación morfológica.</p>
              </div>
            </div>

            <div className="p-3 bg-terracotta-ochre/10 rounded-xl border border-terracotta-ochre/20">
              <span className="text-[10px] font-mono text-terracotta-ochre uppercase font-bold tracking-wider block">Soberanía de Datos Colectivos</span>
              <p className="font-sans text-[11px] text-on-surface leading-relaxed mt-0.5">
                La memoria cultural de los Pastos no es comercializable. Esta aplicación opera bajo principios de soberanía tecnológica sin recopilación extractiva de información familiar.
              </p>
            </div>
          </div>
        </div>
      )}

      <BottomNav currentTab={currentTab} setCurrentTab={setCurrentTab} />
    </div>
  );
}
