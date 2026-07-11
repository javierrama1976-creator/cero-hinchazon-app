import React, { useMemo, useState } from 'react';
import { ShoppingCart, Copy, Plus, Minus, Check, CheckSquare, Square, Info, ShieldAlert } from 'lucide-react';
import { PantryState, Ingredient } from '../types';

interface ShoppingViewProps {
  participants: number;
  setParticipants: React.Dispatch<React.SetStateAction<number>>;
  pantry: PantryState;
  onTogglePantry: (id: keyof PantryState) => void;
}

const INGREDIENTS_BLUEPRINT: Record<keyof PantryState, { name: string; baseQty: number; unit: string; details: string; emoji: string }> = {
  lemons: { name: "Limones frescos y jugosos", baseQty: 3, unit: "unidades", details: "Para el agua despertadora, el agua de pepino y la gelatina express.", emoji: "🍋" },
  ginger: { name: "Raíz de jengibre fresco", baseQty: 1, unit: "raíz mediana", details: "Aporte termogénico, antiinflamatorio y regulador digestivo diario.", emoji: "🫚" },
  cucumber: { name: "Pepinos de ensalada medianos", baseQty: 2, unit: "unidades", details: "Base hidratante cargada de potasio para forzar la diuresis.", emoji: "🥒" },
  mint: { name: "Manojo de menta o hierbabuena", baseQty: 1, unit: "manojo fresco", details: "Añade frescura y relaja las paredes estomacales previniendo gases.", emoji: "🌿" },
  gelatin: { name: "Gelatina sin sabor en polvo", baseQty: 3, unit: "sobres (7g c/u)", details: "Aporte concentrado de aminoácidos reparadores de la mucosa.", emoji: "✉️" },
  hibiscus: { name: "Flor de Jamaica deshidratada (Hibisco)", baseQty: 1, unit: "taza o paquete pequeño", details: "Base potente con efectos drenantes, diuréticos y antioxidantes.", emoji: "🌺" },
  stevia: { name: "Stevia líquida pura o Eritritol", baseQty: 1, unit: "frasco pequeño", details: "Para endulzar de forma natural sin activar la retención osmótica.", emoji: "💧" }
};

export function ShoppingView({ participants, setParticipants, pantry, onTogglePantry }: ShoppingViewProps) {
  const [copied, setCopied] = useState(false);

  // Calculate shopping list based on participant counts and pantry checkmarks
  const shoppingList = useMemo(() => {
    return Object.entries(INGREDIENTS_BLUEPRINT).map(([key, item]) => {
      const typedKey = key as keyof PantryState;
      const calculatedQty = item.baseQty * participants;
      return {
        id: typedKey,
        name: item.name,
        qty: calculatedQty,
        unit: item.unit,
        details: item.details,
        emoji: item.emoji,
        hasIt: pantry[typedKey]
      };
    });
  }, [participants, pantry]);

  const copyToClipboard = () => {
    const missingItems = shoppingList.filter(item => !item.hasIt);
    const ownedItemsCount = shoppingList.filter(item => item.hasIt).length;

    let text = `🛒 *MI LISTA DE COMPRAS - RETO 72h CERO HINCHAZÓN* 🌸\n`;
    text += `Para *${participants} persona${participants > 1 ? 's' : ''}* | Generada desde mi Acompañante Digital\n\n`;

    if (missingItems.length === 0) {
      text += `¡Tengo todos los ingredientes listos en mi cocina! 🎉🥦\n`;
    } else {
      text += `*Ingredientes por comprar:*\n`;
      missingItems.forEach(item => {
        text += `• *${item.name}*: ${item.qty} ${item.unit} (${item.details})\n`;
      });
    }

    if (ownedItemsCount > 0) {
      text += `\n*Ingredientes que ya tengo en despensa:* ${ownedItemsCount} de ${shoppingList.length}\n`;
    }

    text += `\n_Preparado por el Protocolo de Valentina Cruz_ ✨`;

    // Secure custom clipboard writer
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);

    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-slate-100/80 animate-fade-in space-y-8">
      
      {/* Header and counter */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
            <ShoppingCart className="text-pink-500" size={22} />
            Ingredientes y Despensa Inteligente
          </h2>
          <p className="text-xs text-slate-400 font-semibold mt-1">
            Adapta las cantidades del reto al número de personas y diles adiós a las compras innecesarias.
          </p>
        </div>

        {/* Dynamic participant controller */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-2 flex items-center gap-3 shrink-0 self-stretch sm:self-auto justify-between md:justify-start">
          <span className="text-xs font-bold text-slate-500 pl-2">
            Hacen el reto juntos:
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setParticipants(prev => Math.max(1, prev - 1))}
              disabled={participants <= 1}
              className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-pink-500 hover:border-pink-200 flex items-center justify-center transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Minus size={14} />
            </button>
            <span className="text-sm font-extrabold text-slate-800 w-6 text-center">
              {participants}
            </span>
            <button
              onClick={() => setParticipants(prev => Math.min(5, prev + 1))}
              disabled={participants >= 5}
              className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-pink-500 hover:border-pink-200 flex items-center justify-center transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Step 1: Inventory Checklist */}
      <div className="bg-pink-50/15 border border-pink-100/40 p-5 rounded-2xl">
        <span className="text-xs font-extrabold text-pink-700 tracking-wider uppercase block mb-1">
          Paso 1: ¿Qué tienes ya en casa?
        </span>
        <p className="text-[11px] text-slate-400 font-semibold mb-4 leading-relaxed">
          Marca los alimentos que ya tienes en tu refrigerador o despensa. Sus cantidades se restarán automáticamente de tu compra para ahorrar dinero.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
          {shoppingList.map((item) => (
            <button
              key={item.id}
              onClick={() => onTogglePantry(item.id)}
              className={`p-3 rounded-xl border text-left text-xs font-bold transition-all duration-200 flex items-center gap-2.5 active:scale-95 ${
                item.hasIt
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800 shadow-3xs'
                  : 'bg-white border-slate-100/80 text-slate-600 hover:border-slate-200'
              }`}
            >
              <span className="text-2xl filter drop-shadow-sm select-none shrink-0">
                {item.emoji}
              </span>
              <div className="min-w-0">
                <span className="block truncate text-slate-800 font-bold leading-tight">{item.name.split(' ')[0]}</span>
                <span className={`text-[9px] block mt-0.5 font-semibold uppercase tracking-wider ${item.hasIt ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {item.hasIt ? 'Tengo' : 'Falta'}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Step 2: Custom scaled shopping list */}
      <div>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
          <div>
            <span className="text-xs font-bold text-slate-500 tracking-wider uppercase block">
              Paso 2: Lista de Supermercado Ajustada
            </span>
            <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">
              Trae las cantidades optimizadas listas para el fin de semana.
            </span>
          </div>

          <button
            onClick={copyToClipboard}
            className="text-xs font-bold text-pink-600 hover:text-pink-700 bg-pink-50 hover:bg-pink-100 border border-pink-100 px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all active:scale-95 cursor-pointer shadow-3xs"
          >
            <Copy size={13} />
            {copied ? '¡Lista copiada con éxito!' : 'Copiar lista para WhatsApp'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {shoppingList.map((item) => (
            <div
              key={item.id}
              onClick={() => onTogglePantry(item.id)}
              className={`p-4 rounded-xl border transition-all duration-200 flex justify-between items-center cursor-pointer ${
                item.hasIt
                  ? 'bg-slate-50/60 border-slate-100 opacity-60'
                  : 'bg-white border-slate-100 shadow-2xs hover:border-slate-200'
              }`}
            >
              <div className="flex gap-3 items-center min-w-0">
                <div className={`w-5 h-5 rounded-md flex items-center justify-center transition-all shrink-0 ${
                  item.hasIt 
                    ? 'bg-emerald-500 text-white' 
                    : 'border-2 border-slate-200 text-transparent'
                }`}>
                  <Check size={12} strokeWidth={3} />
                </div>
                <div className="min-w-0">
                  <h4 className={`text-sm font-bold truncate leading-tight ${item.hasIt ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                    {item.name}
                  </h4>
                  <span className="text-xs text-slate-400 block truncate mt-0.5 font-semibold">
                    {item.details}
                  </span>
                </div>
              </div>

              <div className="text-right shrink-0 ml-3">
                <span className={`text-xs font-extrabold ${
                  item.hasIt 
                    ? 'text-slate-400 font-medium' 
                    : 'text-pink-600 bg-pink-50 px-2.5 py-1 rounded-lg font-mono'
                }`}>
                  {item.qty} {item.unit.split(' ')[0]}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Economical advisory card */}
      <div className="bg-amber-50/50 rounded-2xl p-4.5 border border-amber-100/80 flex gap-3.5">
        <div className="p-2 bg-amber-100/60 rounded-xl text-amber-600 shrink-0 self-start">
          <ShieldAlert size={18} />
        </div>
        <div>
          <span className="text-xs font-bold text-amber-800 block">Presupuesto Estimado Económico</span>
          <p className="text-[11px] text-amber-700/90 mt-0.5 leading-relaxed font-semibold">
            El coste aproximado de todos los insumos del reto ronda los $5 USD totales por persona. Puedes conseguir los ingredientes en cualquier verdulería o supermercado local tradicional en pocos minutos. ¡Salud y bienestar accesibles!
          </p>
        </div>
      </div>

    </div>
  );
}
