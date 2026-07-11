import React, { useState, useEffect, useMemo } from 'react';
import { Calendar, ShoppingCart, Scale, RotateCcw, Sparkles, Trophy, AlertTriangle, Heart } from 'lucide-react';
import { PantryState, DayProgressState, MetricsState, ActiveTab, DayProgress } from './types';
import { Recipes } from './components/Recipes';
import { ChallengeView } from './components/ChallengeView';
import { ShoppingView } from './components/ShoppingView';
import { MetricsView } from './components/MetricsView';

const DEFAULT_PANTRY: PantryState = {
  lemons: false,
  ginger: false,
  cucumber: false,
  mint: false,
  gelatin: false,
  hibiscus: false,
  stevia: false
};

const DEFAULT_PROGRESS: DayProgressState = {
  1: { awakeWater: false, cucumberWater: false, waterGlasses: 0, expressGelatin: false, reducedSalt: false, avoidSaboteurs: false, walk: false },
  2: { awakeWater: false, cucumberWater: false, waterGlasses: 0, expressGelatin: false, reducedSalt: false, avoidSaboteurs: false, walk: false },
  3: { awakeWater: false, cucumberWater: false, waterGlasses: 0, expressGelatin: false, reducedSalt: false, avoidSaboteurs: false, walk: false }
};

const DEFAULT_METRICS: MetricsState = {
  day1Waist: '',
  day1Weight: '',
  day1Energy: '5',
  day4Waist: '',
  day4Weight: '',
  day4Energy: '5'
};

export default function App() {
  // Active Navigation Tab
  const [activeTab, setActiveTab] = useState<ActiveTab>(() => {
    return (localStorage.getItem('ch_activeTab') as ActiveTab) || 'challenge';
  });

  // Participant Multiplier
  const [participants, setParticipants] = useState<number>(() => {
    const saved = localStorage.getItem('ch_participants');
    return saved ? parseInt(saved, 10) : 1;
  });

  // Owned pantry inventory
  const [pantry, setPantry] = useState<PantryState>(() => {
    const saved = localStorage.getItem('ch_pantry');
    return saved ? JSON.parse(saved) : DEFAULT_PANTRY;
  });

  // Checklist achievements per day
  const [dayProgress, setDayProgress] = useState<DayProgressState>(() => {
    const saved = localStorage.getItem('ch_dayProgress');
    return saved ? JSON.parse(saved) : DEFAULT_PROGRESS;
  });

  // Before & After body metrics
  const [metrics, setMetrics] = useState<MetricsState>(() => {
    const saved = localStorage.getItem('ch_metrics');
    return saved ? JSON.parse(saved) : DEFAULT_METRICS;
  });

  // Custom UI safety confirmation reset modal
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Sync state modifications to local storage
  useEffect(() => {
    localStorage.setItem('ch_activeTab', activeTab);
  }, [activeTab]);

  useEffect(() => {
    localStorage.setItem('ch_participants', participants.toString());
  }, [participants]);

  useEffect(() => {
    localStorage.setItem('ch_pantry', JSON.stringify(pantry));
  }, [pantry]);

  useEffect(() => {
    localStorage.setItem('ch_dayProgress', JSON.stringify(dayProgress));
  }, [dayProgress]);

  useEffect(() => {
    localStorage.setItem('ch_metrics', JSON.stringify(metrics));
  }, [metrics]);

  // Handle checking off pantry ingredients
  const handleTogglePantry = (id: keyof PantryState) => {
    setPantry(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Handle checklist tasks
  const handleTaskChange = (dayNum: 1 | 2 | 3, taskKey: keyof DayProgress, value: any) => {
    setDayProgress(prev => ({
      ...prev,
      [dayNum]: {
        ...prev[dayNum],
        [taskKey]: value
      }
    }));
  };

  // Handle measurement forms
  const handleMetricChange = (field: keyof MetricsState, value: string) => {
    setMetrics(prev => ({ ...prev, [field]: value }));
  };

  // Reset all local achievements
  const handleResetChallenge = () => {
    setPantry(DEFAULT_PANTRY);
    setDayProgress(DEFAULT_PROGRESS);
    setMetrics(DEFAULT_METRICS);
    setParticipants(1);
    setActiveTab('challenge');
    setShowResetConfirm(false);
  };

  // Global Challenge Score Calculation
  const globalStats = useMemo(() => {
    const totalHabits = 21; // 7 habits * 3 days
    let completedCount = 0;

    const days: DayProgress[] = [dayProgress[1], dayProgress[2], dayProgress[3]];
    days.forEach((day) => {
      if (day.awakeWater) completedCount++;
      if (day.cucumberWater) completedCount++;
      if (day.expressGelatin) completedCount++;
      if (day.reducedSalt) completedCount++;
      if (day.avoidSaboteurs) completedCount++;
      if (day.walk) completedCount++;
      completedCount += Math.min(day.waterGlasses, 8) / 8;
    });

    const percentage = Math.round((completedCount / totalHabits) * 100);
    return {
      percentage: Math.min(percentage, 100),
      completed: Math.round(completedCount),
      total: totalHabits
    };
  }, [dayProgress]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased pb-12 selection:bg-pink-100 selection:text-pink-800">
      <div className="max-w-4xl mx-auto px-4 pt-8">
        
        {/* PREMIUM COMPANION HEADER */}
        <header className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-pink-50/60 mb-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-36 h-36 bg-pink-100/40 rounded-full -mr-16 -mt-16 pointer-events-none opacity-60"></div>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10">
            <div>
              <span className="inline-block bg-pink-100 text-pink-700 font-extrabold text-[10px] px-3 py-1 rounded-full uppercase tracking-widest mb-2.5">
                RETO CELL-DREN
              </span>
              <h1 className="text-2xl md:text-3.5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Cero Hinchazón en <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-600">72 Horas</span>
              </h1>
              <p className="text-xs md:text-sm text-slate-400 font-semibold mt-1.5 max-w-2xl">
                Acompañante digital premium para aplanar tu abdomen, drenar líquidos extracelulares y deshinchar tus tejidos antes de que termine el fin de semana. Por Valentina Cruz.
              </p>
            </div>

            {/* Reset progress button */}
            <button
              onClick={() => setShowResetConfirm(true)}
              className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-rose-600 transition-colors border border-slate-200/80 hover:border-rose-200/60 px-3.5 py-2 rounded-xl bg-white shadow-2xs cursor-pointer active:scale-95 shrink-0"
            >
              <RotateCcw size={13} className="text-slate-400" />
              Reiniciar Progreso
            </button>
          </div>

          {/* Reset confirm notification section */}
          {showResetConfirm && (
            <div className="mt-5 p-4.5 bg-rose-50 border border-rose-100/80 rounded-2xl animate-fade-in flex flex-col sm:flex-row justify-between items-center gap-3.5 relative z-15">
              <div className="flex items-start gap-3">
                <AlertTriangle className="text-rose-500 mt-0.5 shrink-0" size={18} />
                <div>
                  <span className="text-xs font-extrabold text-rose-950 block">¿Estás segura de que quieres reiniciar?</span>
                  <span className="text-[11px] text-rose-700/90 block mt-0.5 font-medium leading-relaxed">
                    Esta acción borrará de forma definitiva tu historial de retos, lista de compras y tus medidas privadas de antes/después.
                  </span>
                </div>
              </div>
              <div className="flex gap-2 shrink-0 self-stretch sm:self-auto justify-end">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="px-3.5 py-2 bg-white border border-rose-200 text-xs font-bold text-rose-950 rounded-xl hover:bg-rose-100/40 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleResetChallenge}
                  className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-xs font-bold text-white rounded-xl transition-colors cursor-pointer shadow-3xs"
                >
                  Confirmar Reinicio
                </button>
              </div>
            </div>
          )}

          {/* Global Completion Status Tracker */}
          <div className="mt-8 bg-slate-50 rounded-2xl p-4.5 border border-slate-100/80">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-extrabold text-slate-600 flex items-center gap-1.5">
                <Sparkles size={14} className="text-yellow-500" />
                Progreso de Desinflamación Celular
              </span>
              <span className="text-xs font-extrabold text-pink-600 bg-pink-50 px-2 py-0.5 rounded-md font-mono">
                {globalStats.percentage}%
              </span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-pink-500 to-rose-500 h-full rounded-full transition-all duration-700 ease-out"
                style={{ width: `${globalStats.percentage}%` }}
              ></div>
            </div>
            <div className="flex justify-between items-center mt-3 text-[10px] text-slate-400 font-extrabold">
              <span>{globalStats.completed} de {globalStats.total} objetivos completados en total</span>
              {globalStats.percentage === 100 ? (
                <span className="text-emerald-600 font-extrabold flex items-center gap-1">
                  <Trophy size={12} /> ¡Desintoxicación y drenaje completados!
                </span>
              ) : (
                <span className="text-slate-400 font-medium">Cada vaso de agua y gelatina te acerca al vientre plano 🌸</span>
              )}
            </div>
          </div>
        </header>

        {/* ALWAYS ACCESSIBLE RECIPES SECTION */}
        <Recipes />

        {/* COMPANION NAVIGATION TAB BAR */}
        <nav className="flex gap-2 p-1.5 bg-slate-200/50 rounded-2xl mb-6 shadow-3xs">
          <button
            onClick={() => setActiveTab('challenge')}
            className={`flex-1 py-3 px-3 rounded-xl font-extrabold text-xs md:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'challenge'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Calendar size={16} className={activeTab === 'challenge' ? 'text-pink-500' : 'text-slate-400'} />
            El Reto 72h
          </button>

          <button
            onClick={() => setActiveTab('calculator')}
            className={`flex-1 py-3 px-3 rounded-xl font-extrabold text-xs md:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'calculator'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <ShoppingCart size={16} className={activeTab === 'calculator' ? 'text-pink-500' : 'text-slate-400'} />
            Lista de Compras
          </button>

          <button
            onClick={() => setActiveTab('metrics')}
            className={`flex-1 py-3 px-3 rounded-xl font-extrabold text-xs md:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'metrics'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Scale size={16} className={activeTab === 'metrics' ? 'text-pink-500' : 'text-slate-400'} />
            Antes / Después
          </button>
        </nav>

        {/* DISPLAY CORRESPONDING ACTIVE VIEW COMPONENT */}
        <main className="focus-outline-none">
          {activeTab === 'challenge' && (
            <ChallengeView 
              dayProgress={dayProgress} 
              onTaskChange={handleTaskChange} 
            />
          )}

          {activeTab === 'calculator' && (
            <ShoppingView 
              participants={participants} 
              setParticipants={setParticipants} 
              pantry={pantry} 
              onTogglePantry={handleTogglePantry} 
            />
          )}

          {activeTab === 'metrics' && (
            <MetricsView 
              metrics={metrics} 
              onMetricChange={handleMetricChange} 
            />
          )}
        </main>

        {/* BRANDING PREMIUM FOOTER */}
        <footer className="mt-12 text-center text-slate-400/80 space-y-2 relative">
          <div className="flex justify-center items-center gap-1.5 text-xs font-bold text-slate-400">
            <span>Hecho con</span>
            <Heart size={12} className="text-rose-500 fill-rose-500 animate-pulse" />
            <span>para el Protocolo AMN de Valentina Cruz</span>
          </div>
          <p className="text-[10px] text-slate-300 font-extrabold">
            © 2026 Gelatina Mounjaro • Todos los derechos reservados • Acompañante Digital Premium de Alto Rendimiento.
          </p>
        </footer>

      </div>
    </div>
  );
}
