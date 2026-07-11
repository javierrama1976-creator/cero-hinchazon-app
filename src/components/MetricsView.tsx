import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { Scale, Sparkles, AlertCircle, Heart, Check, Trash2 } from 'lucide-react';
import { MetricsState } from '../types';

interface MetricsViewProps {
  metrics: MetricsState;
  onMetricChange: (field: keyof MetricsState, value: string) => void;
}

export function MetricsView({ metrics, onMetricChange }: MetricsViewProps) {
  
  const results = useMemo(() => {
    const w1 = parseFloat(metrics.day1Waist);
    const w4 = parseFloat(metrics.day4Waist);
    const p1 = parseFloat(metrics.day1Weight);
    const p4 = parseFloat(metrics.day4Weight);

    const waistDiff = (w1 && w4) ? (w1 - w4) : null;
    const weightDiff = (p1 && p4) ? (p1 - p4) : null;
    const energyDiff = parseInt(metrics.day4Energy) - parseInt(metrics.day1Energy);

    return {
      waistDiff,
      weightDiff,
      energyDiff,
      hasWaist: !isNaN(w1) && !isNaN(w4),
      hasWeight: !isNaN(p1) && !isNaN(p4)
    };
  }, [metrics]);

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-slate-100/80 animate-fade-in space-y-8">
      
      {/* Title */}
      <div>
        <h2 className="text-xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
          <Scale className="text-pink-500" size={22} />
          Bitácora de Resultados Antes & Después
        </h2>
        <p className="text-xs text-slate-400 font-semibold mt-1">
          Compara tus medidas corporales del inicio y el final para ver la desinflamación real de tus tejidos.
        </p>
      </div>

      {/* Forms grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Day 1 Form */}
        <div className="bg-slate-50/60 rounded-2xl p-5 border border-slate-100 space-y-4">
          <div className="border-b border-slate-200/60 pb-3">
            <span className="text-[10px] font-extrabold text-pink-600 uppercase tracking-widest block">
              Punto de Partida
            </span>
            <h3 className="text-sm font-extrabold text-slate-800 mt-0.5">
              Día 1 (Mañana del primer día)
            </h3>
          </div>

          {/* Waist */}
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1.5">
              Circunferencia de Cintura (cm)
            </label>
            <input
              type="number"
              placeholder="Ej. 84"
              value={metrics.day1Waist}
              onChange={(e) => onMetricChange('day1Waist', e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:ring-2 focus:ring-pink-500 focus:outline-hidden font-bold text-slate-800 shadow-2xs"
            />
            <span className="text-[10px] text-slate-400 block mt-1.5 font-medium leading-relaxed">
              Mídete de pie a la altura del ombligo con una cinta métrica suelta, sin apretar.
            </span>
          </div>

          {/* Weight */}
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1.5">
              Peso Corporal Inicial (kg) <span className="text-slate-400 text-[10px] font-normal">(Opcional)</span>
            </label>
            <input
              type="number"
              step="0.1"
              placeholder="Ej. 65.2"
              value={metrics.day1Weight}
              onChange={(e) => onMetricChange('day1Weight', e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:ring-2 focus:ring-pink-500 focus:outline-hidden font-bold text-slate-800 shadow-2xs"
            />
          </div>

          {/* Sensation bar */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-bold text-slate-500">
                Sensación de hinchazón:
              </label>
              <span className="text-xs font-extrabold text-pink-600 bg-pink-50 px-2 py-0.5 rounded-md font-mono">
                {metrics.day1Energy} / 10
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={metrics.day1Energy}
              onChange={(e) => onMetricChange('day1Energy', e.target.value)}
              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-pink-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-semibold mt-1">
              <span>Plana y ligera</span>
              <span>Muy hinchada</span>
            </div>
          </div>
        </div>

        {/* Day 4 Form */}
        <div className="bg-pink-50/15 rounded-2xl p-5 border border-pink-100/30 space-y-4">
          <div className="border-b border-pink-100 pb-3">
            <span className="text-[10px] font-extrabold text-pink-600 uppercase tracking-widest block">
              Resultado Final
            </span>
            <h3 className="text-sm font-extrabold text-slate-800 mt-0.5">
              Día 4 (Mañana del cuarto día)
            </h3>
          </div>

          {/* Waist */}
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1.5">
              Circunferencia de Cintura (cm)
            </label>
            <input
              type="number"
              placeholder="Ej. 80.5"
              value={metrics.day4Waist}
              onChange={(e) => onMetricChange('day4Waist', e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:ring-2 focus:ring-pink-500 focus:outline-hidden font-bold text-slate-800 shadow-2xs"
            />
            <span className="text-[10px] text-slate-400 block mt-1.5 font-medium leading-relaxed">
              Mídete exactamente en la misma postura y hora para una comparación honesta.
            </span>
          </div>

          {/* Weight */}
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1.5">
              Peso Corporal Final (kg) <span className="text-slate-400 text-[10px] font-normal">(Opcional)</span>
            </label>
            <input
              type="number"
              step="0.1"
              placeholder="Ej. 63.5"
              value={metrics.day4Weight}
              onChange={(e) => onMetricChange('day4Weight', e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:ring-2 focus:ring-pink-500 focus:outline-hidden font-bold text-slate-800 shadow-2xs"
            />
          </div>

          {/* Sensation bar */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-bold text-slate-500">
                Sensación de hinchazón final:
              </label>
              <span className="text-xs font-extrabold text-pink-600 bg-pink-50 px-2 py-0.5 rounded-md font-mono">
                {metrics.day4Energy} / 10
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={metrics.day4Energy}
              onChange={(e) => onMetricChange('day4Energy', e.target.value)}
              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-pink-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-semibold mt-1">
              <span>Plana y ligera</span>
              <span>Muy hinchada</span>
            </div>
          </div>
        </div>

      </div>

      {/* Result presentation banner */}
      {results.hasWaist ? (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-3xl p-6 text-white space-y-5 shadow-md relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-xl pointer-events-none"></div>

          <div className="text-center">
            <span className="inline-block bg-white/20 text-white font-extrabold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              Reporte de Desinflamación Completo
            </span>
            <h3 className="font-extrabold text-xl flex items-center justify-center gap-1.5">
              <Sparkles className="text-yellow-300 animate-pulse" size={20} />
              ¡Excelente Trabajo de Depuración!
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Waist metric */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 text-center">
              <span className="text-[10px] text-pink-100 font-extrabold uppercase tracking-wider block">
                Cintura Reducida
              </span>
              <span className="text-2xl font-extrabold block mt-1 text-yellow-100">
                {results.waistDiff !== null && results.waistDiff > 0 
                  ? `-${results.waistDiff.toFixed(1)} cm` 
                  : results.waistDiff !== null && results.waistDiff < 0
                  ? `+${Math.abs(results.waistDiff).toFixed(1)} cm`
                  : 'Sin cambios'}
              </span>
            </div>

            {/* Liquid weight metric */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 text-center">
              <span className="text-[10px] text-pink-100 font-extrabold uppercase tracking-wider block">
                Líquidos Liberados
              </span>
              <span className="text-2xl font-extrabold block mt-1 text-yellow-100">
                {results.hasWeight && results.weightDiff !== null
                  ? results.weightDiff > 0 
                    ? `-${results.weightDiff.toFixed(1)} kg` 
                    : `+${Math.abs(results.weightDiff).toFixed(1)} kg`
                  : 'N/A (Sin datos)'}
              </span>
            </div>

            {/* Sensation change */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 text-center">
              <span className="text-[10px] text-pink-100 font-extrabold uppercase tracking-wider block">
                Alivio Digestivo
              </span>
              <span className="text-2xl font-extrabold block mt-1 text-yellow-100">
                {results.energyDiff < 0 
                  ? `${Math.abs(results.energyDiff) * 10}% más libre` 
                  : 'Aliviada'}
              </span>
            </div>
          </div>

          <div className="text-xs text-pink-50 font-medium leading-relaxed max-w-2xl mx-auto text-center border-t border-white/15 pt-4">
            <p>
              <strong>¿Qué significa esto?</strong> La pérdida de volumen y peso que ves reflejada es el resultado de desinflamar los tejidos intestinales y drenar líquidos extracelulares retenidos. Este protocolo exprés reequilibra tus riñones para expulsar toxinas velozmente. Para quemar grasa acumulada de manera sostenida, inicia el protocolo AMN de 30 días de Valentina Cruz. ¡Felicidades!
            </p>
          </div>
        </motion.div>
      ) : (
        <div className="bg-slate-50 border border-slate-200/50 rounded-2xl p-6 text-center text-slate-400">
          <p className="text-xs font-semibold leading-relaxed">
            Completa tus medidas de cintura del <strong>Día 1</strong> y del <strong>Día 4</strong> para desbloquear de forma automática tu reporte analítico personalizado de Valentina Cruz con tus centímetros perdidos y el porcentaje de alivio intestinal.
          </p>
        </div>
      )}

    </div>
  );
}
