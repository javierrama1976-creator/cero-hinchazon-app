import React from 'react';
import { motion } from 'motion/react';
import { Check, Droplet, Sparkles, Flame, Moon, Compass, Trophy, Info, Heart } from 'lucide-react';
import { DayProgressState, DayProgress } from '../types';

interface ChallengeViewProps {
  dayProgress: DayProgressState;
  onTaskChange: (dayNum: 1 | 2 | 3, taskKey: keyof DayProgress, value: any) => void;
}

const SABOTEADORES = [
  { name: 'Refrescos con gas', reason: 'Introducen aire en el tracto digestivo y dilatan las paredes estomacales.' },
  { name: 'Alcohol', reason: 'Deshidrata los órganos, obligando al cuerpo a retener líquidos subcutáneos.' },
  { name: 'Chicle / Goma de mascar', reason: 'Provoca deglución constante de aire (aerofagia), inflando el abdomen.' },
  { name: 'Harinas refinadas', reason: 'Causan picos de insulina y fermentación rápida en el colon.' },
  { name: 'Azúcar blanco o jarabe de maíz', reason: 'Alimenta las bacterias oportunistas del intestino, liberando gases.' }
];

export function ChallengeView({ dayProgress, onTaskChange }: ChallengeViewProps) {
  
  // Calculate day completion percentages
  const getDayCompletion = (day: DayProgress) => {
    let completed = 0;
    if (day.awakeWater) completed++;
    if (day.cucumberWater) completed++;
    if (day.expressGelatin) completed++;
    if (day.reducedSalt) completed++;
    if (day.avoidSaboteurs) completed++;
    if (day.walk) completed++;
    completed += Math.min(day.waterGlasses, 8) / 8;
    return Math.min(Math.round((completed / 7) * 100), 100);
  };

  return (
    <div className="space-y-8">
      
      {/* 5 Saboteurs Info Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 relative overflow-hidden shadow-md">
        <div className="absolute top-0 right-0 w-48 h-48 bg-pink-500/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="relative z-10">
          <span className="inline-block bg-pink-500 text-white font-extrabold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-2">
            ZONA DE CONTROL
          </span>
          <h3 className="text-xl font-extrabold tracking-tight mb-2 flex items-center gap-2">
            <Flame className="text-pink-500 animate-pulse" size={20} />
            Evita los 5 Saboteadores del Vientre Plano
          </h3>
          <p className="text-slate-300 text-xs md:text-sm leading-relaxed mb-4 max-w-2xl">
            Para lograr el drenaje máximo de 72h, tu sistema digestivo debe descansar de alimentos irritantes que fermentan rápidamente. Memoriza o revisa esta lista:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5">
            {SABOTEADORES.map((sab, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 p-3.5 rounded-xl text-center flex flex-col justify-between">
                <span className="w-6 h-6 bg-pink-500/20 text-pink-400 rounded-full flex items-center justify-center text-xs font-bold mx-auto mb-2">
                  {idx + 1}
                </span>
                <span className="font-extrabold text-xs text-white block mb-1">{sab.name}</span>
                <span className="text-[10px] text-slate-400 block font-medium leading-tight">{sab.reason}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3 Days Progression */}
      <div className="space-y-6">
        {([1, 2, 3] as const).map((dayNum) => {
          const day = dayProgress[dayNum];
          const completion = getDayCompletion(day);
          const isComplete = completion === 100;

          return (
            <div
              key={dayNum}
              className={`bg-white rounded-3xl p-6 md:p-8 shadow-xs border transition-all duration-300 ${
                isComplete 
                  ? 'border-emerald-200 bg-emerald-50/5' 
                  : dayNum === 1 
                  ? 'border-pink-100/80 shadow-xs' 
                  : 'border-slate-100 hover:border-slate-200'
              }`}
            >
              {/* Day Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-5 mb-6">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-extrabold shadow-sm ${
                      isComplete 
                        ? 'bg-emerald-500 text-white' 
                        : 'bg-gradient-to-br from-pink-500 to-rose-500 text-white'
                    }`}>
                      {dayNum}
                    </span>
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-800 tracking-tight">
                        Día {dayNum} de tu Plan
                      </h3>
                      <p className="text-xs text-slate-400 font-semibold mt-0.5">
                        {dayNum === 1 && "💧 Arranca la estimulación linfática y renal. Notarás mayor diuresis."}
                        {dayNum === 2 && "🌀 Se activa el tránsito suave y se reduce la distensión intestinal."}
                        {dayNum === 3 && "✨ Desinflamación máxima. Tu ropa quedará mucho más suelta y ligera."}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Day completion pill */}
                <div className="flex items-center gap-3 self-end sm:self-auto">
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block font-extrabold uppercase tracking-wider">
                      Completado
                    </span>
                    <span className={`text-sm font-extrabold ${isComplete ? 'text-emerald-600' : 'text-pink-600'}`}>
                      {completion}%
                    </span>
                  </div>
                  <div className="w-12 h-12 rounded-full relative flex items-center justify-center bg-slate-100 border border-slate-200/60 overflow-hidden">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="24"
                        cy="24"
                        r="20"
                        className="text-slate-200"
                        strokeWidth="3.5"
                        fill="transparent"
                      />
                      <circle
                        cx="24"
                        cy="24"
                        r="20"
                        className={isComplete ? 'text-emerald-500' : 'text-pink-500'}
                        strokeWidth="3.5"
                        fill="transparent"
                        strokeDasharray={2 * Math.PI * 20}
                        strokeDashoffset={2 * Math.PI * 20 * (1 - completion / 100)}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute text-center">
                      {isComplete ? (
                        <Trophy size={16} className="text-yellow-500 mx-auto" />
                      ) : (
                        <span className="text-[10px] font-extrabold text-slate-700">{completion}%</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Task Checklist and Water Tracker */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Left: Essential Recipes */}
                <div className="bg-pink-50/20 rounded-2xl p-5 border border-pink-100/30 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-pink-700 tracking-wider uppercase block">
                      Preparaciones del Día
                    </span>
                    <span className="text-[10px] font-bold text-pink-600 bg-pink-100/50 px-2 py-0.5 rounded-md">
                      Obligatorio
                    </span>
                  </div>

                  {/* Task 1: Awake Water */}
                  <label className="flex items-start gap-3.5 cursor-pointer group p-3 rounded-xl hover:bg-white hover:shadow-2xs transition-all border border-transparent hover:border-slate-100">
                    <input
                      type="checkbox"
                      checked={day.awakeWater}
                      onChange={(e) => onTaskChange(dayNum, 'awakeWater', e.target.checked)}
                      className="mt-1 w-4 h-4 rounded text-pink-600 focus:ring-pink-500 border-slate-300 cursor-pointer accent-pink-500"
                    />
                    <div className="min-w-0">
                      <span className={`text-sm font-bold block ${day.awakeWater ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                        1. Agua Despertadora en Ayunas
                      </span>
                      <span className="text-xs text-slate-400 block font-medium mt-0.5">
                        Agua templada, limón fresco y jengibre rallado al abrir los ojos.
                      </span>
                    </div>
                  </label>

                  {/* Task 2: Cucumber Water */}
                  <label className="flex items-start gap-3.5 cursor-pointer group p-3 rounded-xl hover:bg-white hover:shadow-2xs transition-all border border-transparent hover:border-slate-100">
                    <input
                      type="checkbox"
                      checked={day.cucumberWater}
                      onChange={(e) => onTaskChange(dayNum, 'cucumberWater', e.target.checked)}
                      className="mt-1 w-4 h-4 rounded text-pink-600 focus:ring-pink-500 border-slate-300 cursor-pointer accent-pink-500"
                    />
                    <div className="min-w-0">
                      <span className={`text-sm font-bold block ${day.cucumberWater ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                        2. Agua de Pepino Drenante (1 Litro)
                      </span>
                      <span className="text-xs text-slate-400 block font-medium mt-0.5">
                        Tu bebida base hidratante. Tómala espaciada durante la mañana y la tarde.
                      </span>
                    </div>
                  </label>

                  {/* Task 3: Gelatin */}
                  <label className="flex items-start gap-3.5 cursor-pointer group p-3 rounded-xl hover:bg-white hover:shadow-2xs transition-all border border-transparent hover:border-slate-100">
                    <input
                      type="checkbox"
                      checked={day.expressGelatin}
                      onChange={(e) => onTaskChange(dayNum, 'expressGelatin', e.target.checked)}
                      className="mt-1 w-4 h-4 rounded text-pink-600 focus:ring-pink-500 border-slate-300 cursor-pointer accent-pink-500"
                    />
                    <div className="min-w-0">
                      <span className={`text-sm font-bold block ${day.expressGelatin ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                        3. Gelatina Express de Hibisco
                      </span>
                      <span className="text-xs text-slate-400 block font-medium mt-0.5">
                        Consúmela 30 minutos antes de dormir para reparar la pared digestiva.
                      </span>
                    </div>
                  </label>
                </div>

                {/* Right: Water glasses + lifestyle habits */}
                <div className="space-y-4">
                  {/* Glass Counter */}
                  <div className="bg-sky-50/30 rounded-2xl p-5 border border-sky-100/40 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-sky-700 tracking-wider uppercase">
                          Drenaje Hídrico
                        </span>
                        <span className="text-[10px] text-sky-500 font-extrabold bg-sky-100/50 px-2 py-0.5 rounded-md">
                          Adicional
                        </span>
                      </div>
                      <span className="text-sm font-bold text-slate-800 block mt-1">
                        Meta: 8 vasos de agua pura (250ml c/u)
                      </span>
                      <span className="text-[11px] text-slate-400 block font-medium">
                        Adicionales al litro de agua de pepino diaria para forzar la micción depurativa.
                      </span>
                    </div>

                    <div className="flex items-center justify-between bg-white rounded-xl p-3 border border-sky-100/60 shadow-2xs">
                      <div className="flex gap-1 overflow-x-auto py-1">
                        {([1, 2, 3, 4, 5, 6, 7, 8] as const).map((num) => {
                          const isGlassSelected = day.waterGlasses >= num;
                          return (
                            <button
                              key={num}
                              onClick={() => {
                                const newVal = isGlassSelected ? num - 1 : num;
                                onTaskChange(dayNum, 'waterGlasses', newVal);
                              }}
                              className={`w-7 h-9 rounded-lg flex items-center justify-center transition-all duration-200 active:scale-95 shrink-0 ${
                                isGlassSelected
                                  ? 'bg-sky-500 text-white shadow-xs'
                                  : 'bg-slate-50 border border-slate-200/80 text-slate-300 hover:bg-sky-50/50 hover:text-sky-400'
                              }`}
                            >
                              <Droplet size={14} className={isGlassSelected ? 'fill-current' : 'fill-none'} />
                            </button>
                          );
                        })}
                      </div>
                      <span className="text-sm font-extrabold text-sky-700 min-w-10 text-center select-none font-mono">
                        {day.waterGlasses} / 8
                      </span>
                    </div>
                  </div>

                  {/* Rules Checklist */}
                  <div className="bg-slate-50/60 rounded-2xl p-5 border border-slate-100 space-y-3">
                    <span className="text-xs font-bold text-slate-500 tracking-wider uppercase block">
                      Potenciadores y Restricciones
                    </span>

                    {/* Reduced Salt */}
                    <label className="flex items-start gap-3 cursor-pointer group p-1.5">
                      <input
                        type="checkbox"
                        checked={day.reducedSalt}
                        onChange={(e) => onTaskChange(dayNum, 'reducedSalt', e.target.checked)}
                        className="mt-1 w-4 h-4 rounded text-pink-600 focus:ring-pink-500 border-slate-300 accent-pink-500"
                      />
                      <div>
                        <span className={`text-xs font-bold block ${day.reducedSalt ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                          Sal al mínimo absoluto
                        </span>
                        <span className="text-[10px] text-slate-400 block font-medium">
                          Cada gramo extra de sal puede retener hasta 3 litros de agua subcutánea.
                        </span>
                      </div>
                    </label>

                    {/* Avoid Saboteurs */}
                    <label className="flex items-start gap-3 cursor-pointer group p-1.5">
                      <input
                        type="checkbox"
                        checked={day.avoidSaboteurs}
                        onChange={(e) => onTaskChange(dayNum, 'avoidSaboteurs', e.target.checked)}
                        className="mt-1 w-4 h-4 rounded text-pink-600 focus:ring-pink-500 border-slate-300 accent-pink-500"
                      />
                      <div>
                        <span className={`text-xs font-bold block ${day.avoidSaboteurs ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                          Cero saboteadores del vientre plano
                        </span>
                        <span className="text-[10px] text-slate-400 block font-medium">
                          Sin refrescos, chicles, harinas, alcohol ni azúcares irritantes.
                        </span>
                      </div>
                    </label>

                    {/* Walk walk */}
                    <label className="flex items-start gap-3 cursor-pointer group p-1.5">
                      <input
                        type="checkbox"
                        checked={day.walk}
                        onChange={(e) => onTaskChange(dayNum, 'walk', e.target.checked)}
                        className="mt-1 w-4 h-4 rounded text-pink-600 focus:ring-pink-500 border-slate-300 accent-pink-500"
                      />
                      <div>
                        <span className={`text-xs font-bold block ${day.walk ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                          Caminata digestiva suave (20 min) <span className="text-[8px] uppercase font-bold bg-pink-100 text-pink-600 px-1.5 py-0.5 rounded ml-1.5">Potenciador</span>
                        </span>
                        <span className="text-[10px] text-slate-400 block font-medium">
                          Caminar tranquilamente tras almorzar relaja el nervio vago y estimula el drenaje.
                        </span>
                      </div>
                    </label>
                  </div>
                </div>

              </div>

              {/* Day Complete Badge */}
              {isComplete && (
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="mt-5 p-3.5 bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-bold rounded-xl flex items-center justify-center gap-2"
                >
                  <Trophy className="text-emerald-600 animate-bounce" size={16} />
                  <span>¡Objetivos del Día {dayNum} completados al 100%! El drenaje celular se ha completado perfectamente hoy.</span>
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
}
