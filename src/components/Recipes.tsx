import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, Clock, Sparkles, Droplet, Flame, Leaf } from 'lucide-react';

interface RecipeProps {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  time: string;
  importance: string;
  ingredients: string[];
  preparation: string[];
  tips: string;
  colorClass: string;
}

const recipesData: RecipeProps[] = [
  {
    id: 'r1',
    title: 'Agua Despertadora de Limón y Jengibre',
    subtitle: 'Activa tu metabolismo y drena jugos gástricos en ayunas',
    emoji: '🍋',
    time: '3 min',
    importance: 'Crítico al despertar para rehidratar el cuerpo y activar la diuresis natural tras el sueño.',
    ingredients: [
      '1 vaso grande de agua templada/tibia (no hirviendo)',
      'Jugo de 1/2 limón fresco exprimido al instante',
      '1 cucharadita de jengibre fresco rallado (o 1/2 cucharadita de jengibre puro en polvo)'
    ],
    preparation: [
      'Calienta un vaso de agua pura hasta que esté templada al tacto.',
      'Exprime la mitad de un limón jugoso directamente sobre el agua.',
      'Agrega el jengibre rallado y remueve vigorosamente durante 15 segundos.',
      'Tómalo a sorbos lentos justo al levantarte de la cama.'
    ],
    tips: 'Espera entre 15 y 20 minutos antes de ingerir cualquier alimento o café para permitir que el limón y el jengibre realicen su efecto depurativo.',
    colorClass: 'from-amber-400 to-yellow-500'
  },
  {
    id: 'r2',
    title: 'Agua de Pepino Drenante Continuo',
    subtitle: 'Tu combustible hidratante contra la retención de líquidos',
    emoji: '🥒',
    time: '5 min',
    importance: 'El pepino es rico en silicio y potasio, minerales clave que ayudan a expulsar el exceso de sodio celular.',
    ingredients: [
      '1 pepino mediano lavado con piel (cortado en rodajas muy delgadas)',
      '1 litro de agua pura filtrada',
      'Jugo fresco de 1/4 de limón',
      '4 a 5 hojas de menta o hierbabuena fresca ligeramente machacadas'
    ],
    preparation: [
      'En una jarra de vidrio o termo de 1 litro, coloca las rodajas del pepino.',
      'Añade las hojas de menta dándoles un ligero golpe previo para liberar sus aceites esenciales.',
      'Exprime el cuarto de limón y llena la jarra con el agua filtrada.',
      'Permite que repose en la nevera o a temperatura ambiente por un mínimo de 30 minutos antes de comenzar a beberlo.'
    ],
    tips: 'Esta bebida debe sustituir cualquier refresco, jugo industrializado o té endulzado durante las 72 horas. Cuando se termine el agua, puedes rellenar la jarra con más agua una vez más aprovechando los mismos ingredientes.',
    colorClass: 'from-emerald-400 to-teal-500'
  },
  {
    id: 'r3',
    title: 'Gelatina Express de Hibisco y Colágeno',
    subtitle: 'El pilar desinflamatorio nocturno definitivo',
    emoji: '🍵',
    time: '10 min prep + 2h frío',
    importance: 'Consumida 30 minutos antes de acostarte, repara la mucosa digestiva y drena líquidos acumulados durante la noche.',
    ingredients: [
      '1 sobre de gelatina sin sabor en polvo (7g o equivalente a una porción)',
      '1 taza de infusión ultra-concentrada de flores de hibisco (flor de Jamaica)',
      'Jugo fresco de 1/2 limón',
      '1/2 cucharadita de jengibre fresco rallado',
      'Endulzante natural al gusto (Stevia pura o eritritol, evita el azúcar)'
    ],
    preparation: [
      'Hierve una taza de agua con un puñado generoso de flores de hibisco y el jengibre por 5 minutos para lograr una infusión roja oscura y potente. Cuela.',
      'Hidrata el sobre de gelatina sin sabor en 3 cucharadas de agua fría en un tazón pequeño durante 2 minutos hasta que espese.',
      'Vierte la gelatina hidratada sobre la infusión caliente de hibisco y jengibre. Remueve hasta que se disuelva por completo.',
      'Agrega el jugo de limón y la stevia al gusto. Transfiere a un molde individual y refrigera por un mínimo de 2 horas hasta que cuaje.'
    ],
    tips: 'La noche es el momento en el que el cuerpo drena y regenera tejidos de forma natural. Este paso nocturno es obligatorio y el secreto detrás de levantarse con el vientre notablemente más plano.',
    colorClass: 'from-pink-500 to-rose-600'
  }
];

export function Recipes() {
  const [expandedRecipe, setExpandedRecipe] = useState<string | null>(null);

  const toggleRecipe = (id: string) => {
    setExpandedRecipe(prev => (prev === id ? null : id));
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-xs border border-slate-100/80 mb-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2.5 bg-pink-50 rounded-xl text-pink-600">
          <Leaf size={20} className="stroke-[2.5]" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-800 tracking-tight">
            Guía de Preparaciones Clave
          </h3>
          <p className="text-xs text-slate-400 font-semibold">
            Haz clic en cada preparación para revelar sus secretos, ingredientes y forma de consumo.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
        {recipesData.map((recipe) => {
          const isExpanded = expandedRecipe === recipe.id;

          return (
            <div
              key={recipe.id}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isExpanded
                  ? 'border-pink-200 shadow-md md:col-span-3'
                  : 'border-slate-100 hover:border-pink-100 hover:bg-slate-50/50'
              }`}
            >
              {/* Trigger */}
              <button
                onClick={() => toggleRecipe(recipe.id)}
                className="w-full flex items-center justify-between p-4 text-left transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-3xl shrink-0 filter drop-shadow-sm select-none">
                    {recipe.emoji}
                  </span>
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-slate-400 block tracking-wider uppercase">
                      {recipe.id === 'r1' ? 'A Primera Hora' : recipe.id === 'r2' ? 'Durante el Día' : 'Antes de Dormir'}
                    </span>
                    <h4 className="text-sm font-extrabold text-slate-800 truncate">
                      {recipe.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 font-medium truncate mt-0.5">
                      {recipe.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 ml-2">
                  <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md hidden sm:inline-block">
                    {recipe.time}
                  </span>
                  <div className="p-1.5 rounded-lg bg-slate-50 text-slate-400">
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </div>
              </button>

              {/* Collapsible Content */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="p-5 border-t border-slate-100 bg-slate-50/40 text-slate-700 text-xs md:text-sm space-y-4">
                      {/* Por qué importa */}
                      <div className="bg-white p-4 rounded-xl border border-slate-100/60 shadow-2xs">
                        <span className="text-xs font-extrabold text-slate-500 tracking-wider uppercase block mb-1 flex items-center gap-1">
                          <Sparkles size={13} className="text-pink-500" /> ¿Por qué es fundamental?
                        </span>
                        <p className="text-xs text-slate-600 leading-relaxed font-medium">
                          {recipe.importance}
                        </p>
                      </div>

                      {/* Ingredients & Prep Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Ingredientes */}
                        <div className="bg-white p-4 rounded-xl border border-slate-100/60 shadow-2xs">
                          <span className="text-xs font-extrabold text-slate-500 tracking-wider uppercase block mb-3 flex items-center gap-1">
                            <Droplet size={13} className="text-sky-500" /> Ingredientes Necesarios
                          </span>
                          <ul className="space-y-2">
                            {recipe.ingredients.map((ing, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                                <span className="text-pink-500 font-extrabold mt-0.5">•</span>
                                <span>{ing}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Preparación */}
                        <div className="bg-white p-4 rounded-xl border border-slate-100/60 shadow-2xs">
                          <span className="text-xs font-extrabold text-slate-500 tracking-wider uppercase block mb-3 flex items-center gap-1">
                            <Flame size={13} className="text-orange-500" /> Paso a Paso
                          </span>
                          <ol className="space-y-2.5">
                            {recipe.preparation.map((step, idx) => (
                              <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600 font-medium">
                                <span className="w-5 h-5 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center text-[10px] font-extrabold shrink-0 mt-0.5">
                                  {idx + 1}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>

                      {/* Valentina's Pro-Tip */}
                      <div className="bg-pink-50/50 border border-pink-100 p-4 rounded-xl">
                        <span className="text-xs font-bold text-pink-700 block uppercase tracking-wider mb-1 flex items-center gap-1">
                          💡 Consejo de Valentina
                        </span>
                        <p className="text-xs text-pink-900 leading-relaxed font-semibold">
                          {recipe.tips}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
