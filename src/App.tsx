/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Beaker, 
  Cpu, 
  Hammer, 
  Palette, 
  Binary, 
  ArrowLeft, 
  Star, 
  ArrowRight, 
  ArrowUp, 
  ArrowDown,
  RotateCcw,
  CheckCircle2,
  Trophy
} from 'lucide-react';

// --- Types ---
type STEAMCategory = 'science' | 'technology' | 'engineering' | 'arts' | 'math' | null;

// --- Constants ---
const CATEGORIES = [
  { id: 'science', name: 'Ciencia', icon: Beaker, color: 'bg-blue-400', hover: 'hover:bg-blue-500', shadow: 'shadow-blue-200' },
  { id: 'technology', name: 'Tecnología', icon: Cpu, color: 'bg-purple-400', hover: 'hover:bg-purple-500', shadow: 'shadow-purple-200' },
  { id: 'engineering', name: 'Ingeniería', icon: Hammer, color: 'bg-orange-400', hover: 'hover:bg-orange-500', shadow: 'shadow-orange-200' },
  { id: 'arts', name: 'Arte', icon: Palette, color: 'bg-pink-400', hover: 'hover:bg-pink-500', shadow: 'shadow-pink-200' },
  { id: 'math', name: 'Mate', icon: Binary, color: 'bg-green-400', hover: 'hover:bg-green-500', shadow: 'shadow-green-200' },
] as const;

// --- Components ---

const FloatingIcon = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    animate={{ 
      y: [0, -10, 0],
      rotate: [-2, 2, -2]
    }}
    transition={{ 
      duration: 4, 
      repeat: Infinity, 
      ease: "easeInOut" 
    }}
  >
    {children}
  </motion.div>
);

const Header = ({ onBack, title }: { onBack?: () => void, title: string }) => (
  <header className="fixed top-0 left-0 right-0 p-4 md:p-6 flex items-center justify-between z-50 bg-gradient-to-b from-black/20 to-transparent">
    {onBack ? (
      <motion.button 
        id="back-button"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onBack}
        className="p-3 bg-white rounded-2xl shadow-xl hover:bg-slate-50 transition-colors"
      >
        <ArrowLeft className="w-6 h-6 md:w-8 md:h-8 text-slate-700" />
      </motion.button>
    ) : <div className="w-12 h-12" />}
    <h1 className="text-2xl md:text-4xl font-black text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] text-center flex-1 px-2 uppercase tracking-wide">{title}</h1>
    <div className="w-12 h-12" />
  </header>
);

// 1. Science: Color Mixing
const ScienceActivity = () => {
  const [color1, setColor1] = useState<string | null>(null);
  const [color2, setColor2] = useState<string | null>(null);

  const colors = [
    { name: 'Rojo', value: '#EF4444' },
    { name: 'Azul', value: '#3B82F6' },
    { name: 'Amarillo', value: '#FBBF24' },
  ];

  const mixColors = (c1: string, c2: string) => {
    const pair = [c1, c2].sort().join('-');
    switch (pair) {
      case '#3B82F6-#EF4444': return '#8B5CF6'; // Purple
      case '#EF4444-#FBBF24': return '#F97316'; // Orange
      case '#3B82F6-#FBBF24': return '#22C55E'; // Green
      default: return 'transparent';
    }
  };

  const resultColor = color1 && color2 ? mixColors(color1, color2) : null;

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] p-4 gap-6 max-w-full">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-lg md:text-2xl font-bold text-white bg-white/20 backdrop-blur-md px-6 py-3 rounded-full text-center"
      >
        ¡Mezcla dos colores mágicos!
      </motion.div>
      
      <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center">
        <div className="flex md:flex-col gap-4">
          {colors.map((c, i) => (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.1 }}
              id={`color-1-${c.name}`}
              key={`c1-${c.name}`}
              onClick={() => setColor1(c.value)}
              className={`w-16 h-16 md:w-20 md:h-20 rounded-full border-4 ${color1 === c.value ? 'border-white scale-110 shadow-[0_0_20px_rgba(255,255,255,0.5)]' : 'border-transparent opacity-80'}`}
              style={{ backgroundColor: c.value }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>

        <div className="text-4xl text-white font-black rotate-90 md:rotate-0">+</div>

        <div className="flex md:flex-col gap-4">
          {colors.map((c, i) => (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              id={`color-2-${c.name}`}
              key={`c2-${c.name}`}
              onClick={() => setColor2(c.value)}
              className={`w-16 h-16 md:w-20 md:h-20 rounded-full border-4 ${color2 === c.value ? 'border-white scale-110 shadow-[0_0_20px_rgba(255,255,255,0.5)]' : 'border-transparent opacity-80'}`}
              style={{ backgroundColor: c.value }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>

        <div className="text-4xl text-white font-black rotate-90 md:rotate-0">=</div>

        <motion.div 
          animate={{ 
            scale: resultColor ? [1, 1.2, 1.1] : 1,
            rotate: resultColor ? [0, 5, -5, 0] : 0
          }}
          className="w-32 h-32 md:w-48 md:h-48 rounded-[2rem] border-8 border-white shadow-2xl flex items-center justify-center overflow-hidden bg-white/10"
        >
          <AnimatePresence mode="wait">
            {resultColor ? (
              <motion.div 
                key={resultColor}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full h-full" 
                style={{ backgroundColor: resultColor }} 
              />
            ) : (
               <div className="text-white/30 text-6xl md:text-8xl font-black">?</div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        id="reset-science"
        onClick={() => { setColor1(null); setColor2(null); }}
        className="mt-6 px-8 py-3 bg-white text-slate-800 rounded-full font-black flex items-center gap-2 shadow-xl"
      >
        <RotateCcw size={24} /> OTRA VEZ
      </motion.button>
    </div>
  );
};


// 2. Technology: Command Robot
const TechActivity = () => {
  const [commands, setCommands] = useState<('up' | 'down' | 'left' | 'right')[]>([]);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isMoving, setIsMoving] = useState(false);
  const [victory, setVictory] = useState(false);

  const gridSize = 4;
  const target = { x: 3, y: 3 };

  const playCommands = async () => {
    setIsMoving(true);
    let currentX = position.x;
    let currentY = position.y;

    for (const cmd of commands) {
      await new Promise(resolve => setTimeout(resolve, 600));
      if (cmd === 'up' && currentY > 0) currentY--;
      if (cmd === 'down' && currentY < gridSize - 1) currentY++;
      if (cmd === 'left' && currentX > 0) currentX--;
      if (cmd === 'right' && currentX < gridSize - 1) currentX++;
      
      setPosition({ x: currentX, y: currentY });
      if (currentX === target.x && currentY === target.y) {
        setTimeout(() => setVictory(true), 500);
        break;
      }
    }
    setIsMoving(false);
    setCommands([]);
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 gap-4 md:gap-8 w-full">
      <div className="text-center">
        <h3 className="text-xl md:text-2xl font-bold text-white mb-1">¡Ayuda al Robot!</h3>
        <p className="text-white/70 text-sm md:text-base">Dale órdenes para llegar a la estrella</p>
      </div>
      
      <div className="grid grid-cols-4 gap-2 bg-white/10 p-2 rounded-3xl backdrop-blur-sm shadow-2xl border-4 border-white/20">
        {Array.from({ length: gridSize * gridSize }).map((_, i) => {
          const x = i % gridSize;
          const y = Math.floor(i / gridSize);
          const isRobot = position.x === x && position.y === y;
          const isTarget = target.x === x && target.y === y;

          return (
            <div key={i} className="w-16 h-16 md:w-24 md:h-24 bg-white/10 rounded-2xl flex items-center justify-center relative overflow-hidden">
               {isRobot && (
                 <motion.div 
                    layoutId="robot" 
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    className="text-purple-600 bg-white p-2 md:p-4 rounded-2xl shadow-xl z-10"
                  >
                   <Cpu className="w-8 h-8 md:w-12 md:h-12" />
                 </motion.div>
               )}
               {isTarget && !isRobot && (
                 <motion.div 
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="text-yellow-400"
                  >
                    <Star className="w-8 h-8 md:w-12 md:h-12" fill="currentColor" />
                 </motion.div>
               )}
               {/* Grid texture */}
               <div className="absolute inset-0 border border-white/5 pointer-events-none" />
            </div>
          );
        })}
      </div>

      <div className="flex flex-col items-center gap-6 w-full max-w-sm">
        <div className="flex gap-3">
          {(['up', 'down', 'left', 'right'] as const).map(dir => (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              id={`cmd-${dir}`}
              key={dir}
              onClick={() => setCommands([...commands, dir])}
              disabled={isMoving}
              className="p-3 md:p-5 bg-white rounded-2xl shadow-xl disabled:opacity-30 transition-shadow hover:shadow-2xl"
            >
              {dir === 'up' && <ArrowUp className="text-purple-600 w-6 h-6 md:w-8 md:h-8" strokeWidth={3} />}
              {dir === 'down' && <ArrowDown className="text-purple-600 w-6 h-6 md:w-8 md:h-8" strokeWidth={3} />}
              {dir === 'left' && <ArrowLeft className="text-purple-600 w-6 h-6 md:w-8 md:h-8" strokeWidth={3} />}
              {dir === 'right' && <ArrowRight className="text-purple-600 w-6 h-6 md:w-8 md:h-8" strokeWidth={3} />}
            </motion.button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 w-full">
          <div className="flex flex-wrap gap-1 p-2 bg-black/20 rounded-xl min-h-[44px] min-w-[120px] items-center justify-center">
            {commands.length === 0 && <span className="text-white/30 text-xs uppercase font-bold">Sin órdenes</span>}
            <AnimatePresence>
              {commands.map((c, i) => (
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  key={i} 
                  className={`w-6 h-6 rounded-md flex items-center justify-center shadow-sm bg-purple-100`}
                >
                   {c === 'up' && <ArrowUp size={12} className="text-purple-600" />}
                   {c === 'down' && <ArrowDown size={12} className="text-purple-600" />}
                   {c === 'left' && <ArrowLeft size={12} className="text-purple-600" />}
                   {c === 'right' && <ArrowRight size={12} className="text-purple-600" />}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            id="play-commands"
            onClick={playCommands}
            disabled={commands.length === 0 || isMoving}
            className="px-10 py-4 bg-green-500 text-white font-black text-xl rounded-full shadow-[0_8px_0_rgb(22,163,74)] active:shadow-none active:translate-y-2 transition-all disabled:opacity-50"
          >
            ¡EJECUTAR!
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {victory && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center bg-indigo-900/90 z-[100] p-4"
          >
            <motion.div 
              initial={{ scale: 0.5, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              className="bg-white p-8 md:p-12 rounded-[3rem] text-center flex flex-col items-center shadow-2xl"
            >
              <Trophy className="text-yellow-400 w-24 h-24 md:w-32 md:h-32 mb-6 drop-shadow-lg" />
              <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-4">¡GENIAL!</h2>
              <p className="text-slate-500 font-bold mb-8 italic">¡Eres un experto en robots!</p>
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                id="reset-tech"
                onClick={() => { setVictory(false); setPosition({ x: 0, y: 0 }); }}
                className="px-10 py-4 bg-purple-600 text-white rounded-full font-black text-xl shadow-xl"
              >
                Jugar de nuevo
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


// 3. Engineering: Shape Puzzle
const EngActivity = () => {
  const [completed, setCompleted] = useState<string[]>([]);
  const shapes = [
    { id: 'square', type: 'Cuadrado', icon: '■', color: 'bg-red-400', shadow: 'shadow-red-200' },
    { id: 'circle', type: 'Círculo', icon: '●', color: 'bg-blue-400', shadow: 'shadow-blue-200' },
    { id: 'triangle', type: 'Triángulo', icon: '▲', color: 'bg-yellow-400', shadow: 'shadow-yellow-200' },
  ];

  const handleComplete = (id: string) => {
    if (!completed.includes(id)) {
      setCompleted([...completed, id]);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 gap-6 md:gap-10 w-full max-w-2xl">
      <div className="text-center bg-white/20 px-6 py-2 rounded-full backdrop-blur-md">
        <p className="text-white font-black md:text-xl italic">¡Coloca las piezas en su lugar!</p>
      </div>
      
      <div className="flex flex-row md:flex-row gap-8 md:gap-24 items-center justify-center w-full">
        {/* Shadow targets */}
        <div className="grid grid-cols-1 gap-6 md:gap-10">
          {shapes.map(s => (
            <div 
              key={s.id} 
              className={`w-24 h-24 md:w-32 md:h-32 border-4 border-dashed border-white/30 flex items-center justify-center text-6xl text-white/10 relative rounded-3xl bg-black/5`}
            >
              <AnimatePresence>
                {completed.includes(s.id) && (
                  <motion.div 
                    initial={{ scale: 2, opacity: 0, rotate: 45 }} 
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    key={s.id}
                    className={`absolute inset-0 m-2 rounded-2xl flex items-center justify-center text-4xl md:text-6xl text-white ${s.color} shadow-lg`}
                  >
                    {s.icon}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <motion.div 
           animate={{ x: [0, 10, 0] }} 
           transition={{ repeat: Infinity, duration: 2 }}
           className="text-white/40 text-4xl font-black hidden md:block"
        >
          ←
        </motion.div>

        {/* Source shapes */}
        <div className="grid grid-cols-1 gap-6 md:gap-10">
          {shapes.map(s => (
            <motion.button
              id={`source-${s.id}`}
              key={s.id}
              disabled={completed.includes(s.id)}
              onClick={() => handleComplete(s.id)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`w-24 h-24 md:w-32 md:h-32 ${s.color} rounded-3xl flex items-center justify-center text-4xl md:text-6xl text-white shadow-[0_8px_0_rgba(0,0,0,0.15)] active:shadow-none active:translate-y-2 transition-all disabled:opacity-0 disabled:pointer-events-none`}
            >
              {s.icon}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center gap-4 mt-4">
        {completed.length === shapes.length && (
           <motion.div 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            className="text-white text-2xl font-black flex items-center gap-2 bg-green-500 px-8 py-3 rounded-full shadow-xl"
          >
              <CheckCircle2 size={32} /> ¡INGENIERO GENIAL!
           </motion.div>
        )}

        <motion.button 
          whileHover={{ scale: 1.1 }}
          onClick={() => setCompleted([])}
          className="px-6 py-2 text-white/60 hover:text-white font-bold bg-white/10 rounded-full transition-colors"
        >
          Limpiar Todo
        </motion.button>
      </div>
    </div>
  );
};


// 4. Arts: Musical Palette
const ArtsActivity = () => {
  const [paint, setPaint] = useState<{ x: number, y: number, color: string, id: number }[]>([]);
  const [activeColor, setActiveColor] = useState('#EF4444');

  const palette = ['#EF4444', '#3B82F6', '#22C55E', '#FBBF24', '#EC4899', '#8B5CF6'];

  const handleClick = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    
    setPaint([...paint, { 
      x: clientX - rect.left, 
      y: clientY - rect.top, 
      color: activeColor,
      id: Date.now()
    }]);
  };

  return (
    <div className="flex flex-col items-center justify-center gap-6 w-full max-w-4xl px-4">
      <div className="flex flex-wrap items-center justify-center gap-3 p-4 bg-white/20 rounded-[2.5rem] backdrop-blur-xl border-4 border-white/20 shadow-2xl">
        {palette.map(c => (
          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            id={`color-${c}`}
            key={c}
            onClick={() => setActiveColor(c)}
            className={`w-10 h-10 md:w-14 md:h-14 rounded-full border-4 transition-all ${activeColor === c ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-80'}`}
            style={{ backgroundColor: c }}
          />
        ))}
      </div>

      <motion.div 
        id="drawing-canvas"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full h-[55vh] md:h-[60vh] bg-white rounded-[3rem] shadow-[inset_0_5px_15px_rgba(0,0,0,0.1)] relative overflow-hidden touch-none cursor-crosshair border-8 border-white/20"
        onMouseDown={handleClick}
        onTouchStart={handleClick}
      >
        <AnimatePresence>
          {paint.map((p) => (
            <motion.div
              layoutId={String(p.id)}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              key={p.id}
              className="absolute rounded-full pointer-events-none"
              style={{ 
                left: p.x - 25, 
                top: p.y - 25, 
                width: 50, 
                height: 50, 
                backgroundColor: p.color,
                opacity: 0.7,
                boxShadow: `0 0 15px ${p.color}`
              }}
            />
          ))}
        </AnimatePresence>
        
        {paint.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center text-slate-300 font-black text-xl md:text-3xl uppercase tracking-tighter opacity-40">
            ¡Toca para pintar música!
          </div>
        )}
      </motion.div>

      <div className="flex gap-4">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          id="reset-arts"
          onClick={() => setPaint([])}
          className="px-8 py-3 bg-white/20 text-white rounded-full font-black shadow-lg hover:bg-white/30 transition-colors"
        >
          BORRAR TODO
        </motion.button>
      </div>
    </div>
  );
};


// 5. Math: Counting Forest
const MathActivity = () => {
  const [stars, setStars] = useState<{ id: number, x: number, y: number }[]>([]);
  const [count, setCount] = useState(0);
  const targetCount = 5;

  useEffect(() => {
    if (stars.length === 0 && count === 0) {
      const newStars = Array.from({ length: targetCount }).map((_, i) => ({
        id: Math.random(),
        x: Math.random() * 70 + 15,
        y: Math.random() * 60 + 20
      }));
      setStars(newStars);
    }
  }, [stars.length, count]);

  const handleStarClick = (id: number) => {
    setStars(stars.filter(s => s.id !== id));
    setCount(c => c + 1);
  };

  const handleReset = () => {
    setCount(0);
    setStars([]);
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 gap-6 md:gap-8 w-full max-w-4xl">
      <div className="flex items-center gap-6">
        <motion.div 
          key={count}
          initial={{ scale: 0.8 }}
          animate={{ scale: 1.1 }}
          className="text-5xl md:text-7xl font-black text-white bg-green-500 px-10 py-4 rounded-[2.5rem] shadow-[0_10px_0_rgb(22,163,74)]"
        >
          {count}
        </motion.div>
        <div className="text-white text-3xl font-black opacity-40">/</div>
        <div className="text-4xl md:text-5xl font-black text-white bg-white/20 px-8 py-3 rounded-[2rem]">
          {targetCount}
        </div>
      </div>
      
      <div className="w-full h-[50vh] md:h-[55vh] bg-indigo-950 border-8 border-white/20 rounded-[3rem] relative overflow-hidden shadow-2xl">
        {/* Sky gradient and decor */}
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-950 via-indigo-900 to-indigo-800" />
        
        <AnimatePresence>
          {stars.map((s, i) => (
            <motion.button
              id={`star-${s.id}`}
              key={s.id}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ 
                scale: 1, 
                rotate: 0,
                y: [0, -10, 0]
              }}
              exit={{ 
                scale: 3, 
                opacity: 0, 
                rotate: 180,
                transition: { duration: 0.3 }
              }}
              transition={{ 
                delay: i * 0.1,
                y: { repeat: Infinity, duration: 2 + i * 0.5 } 
              }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.8 }}
              onClick={() => handleStarClick(s.id)}
              className="absolute text-yellow-300 drop-shadow-[0_0_20px_rgba(253,224,71,0.6)] z-10 p-2"
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
            >
              <Star className="w-12 h-12 md:w-16 md:h-16" fill="currentColor" />
            </motion.button>
          ))}
        </AnimatePresence>
        
        <AnimatePresence>
          {count === targetCount && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }} 
              animate={{ opacity: 1, scale: 1 }} 
              className="absolute inset-0 bg-yellow-400/20 flex flex-col items-center justify-center backdrop-blur-sm z-50 text-center p-6"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <Trophy className="text-yellow-400 w-24 h-24 mb-4 drop-shadow-xl" />
              </motion.div>
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6 drop-shadow-lg">¡MATE-MAGO!</h2>
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                id="replay-math"
                onClick={handleReset}
                className="px-10 py-4 bg-white text-indigo-600 font-black text-2xl rounded-full shadow-2xl"
              >
                ¡OTRA VEZ!
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ambient background decor */}
        <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl" />
        <div className="absolute top-[-10%] right-[-10%] w-48 h-48 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="text-white text-lg md:text-2xl font-black italic opacity-80 animate-bounce">
        ¡Atrapa todas las estrellas!
      </div>
    </div>
  );
};


// --- Main App ---

export default function App() {
  const [view, setView] = useState<STEAMCategory>(null);

  const renderActivity = () => {
    switch (view) {
      case 'science': return <ScienceActivity />;
      case 'technology': return <TechActivity />;
      case 'engineering': return <EngActivity />;
      case 'arts': return <ArtsActivity />;
      case 'math': return <MathActivity />;
      default: return null;
    }
  };

  const getTitle = () => {
    if (!view) return "Exploradores STEAM";
    return CATEGORIES.find(c => c.id === view)?.name || "";
  };

  const getBg = () => {
    if (!view) return "bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600";
    return CATEGORIES.find(c => c.id === view)?.color || "bg-slate-800";
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.5, y: 30 },
    show: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 200, damping: 15 }
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-1000 font-sans selection:bg-white/30 relative overflow-x-hidden ${getBg()}`}>
      <Header onBack={view ? () => setView(null) : undefined} title={getTitle()} />

      <main className="pt-24 pb-8 flex items-center justify-center min-h-[90vh] px-4">
        <AnimatePresence mode="wait">
          {!view ? (
            <motion.div 
              key="menu"
              variants={containerVariants}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              className="flex flex-col items-center w-full max-w-6xl"
            >
              <motion.div variants={itemVariants} className="text-center mb-10">
                <p className="text-white/90 text-xl font-bold bg-white/10 px-6 py-2 rounded-full backdrop-blur-sm">
                  ¿Qué quieres explorar hoy?
                </p>
              </motion.div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 w-full">
                {CATEGORIES.map((cat, idx) => (
                  <motion.button
                    variants={itemVariants}
                    id={`cat-${cat.id}`}
                    key={cat.id}
                    onClick={() => setView(cat.id as STEAMCategory)}
                    whileHover={{ scale: 1.05, rotate: idx % 2 === 0 ? 1 : -1 }}
                    whileTap={{ scale: 0.95 }}
                    className={`group relative flex flex-col items-center justify-center p-8 md:p-12 ${cat.color} ${cat.hover} rounded-[3.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all border-8 border-white/30 aspect-square w-full sm:max-w-xs mx-auto`}
                  >
                    <FloatingIcon>
                      <div className="bg-white/20 p-8 rounded-full mb-6 group-hover:bg-white/30 transition-colors shadow-inner">
                        <cat.icon className="w-16 h-16 md:w-20 md:h-20 text-white" strokeWidth={3} />
                      </div>
                    </FloatingIcon>
                    <span className="text-3xl md:text-4xl font-black text-white uppercase tracking-wider">{cat.name}</span>
                    
                    {/* Decorative elements */}
                    <div className="absolute top-6 right-6 w-12 h-12 bg-white/10 rounded-full blur-xl animate-pulse" />
                    <div className="absolute bottom-10 left-6 w-20 h-20 bg-white/5 rounded-full blur-2xl" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="activity"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -50, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="w-full flex justify-center items-center"
            >
              {renderActivity()}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Playful background particles/textures */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse " />
        <div className="absolute top-3/4 -right-20 w-96 h-96 bg-black/10 rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .activity-card {
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
        }
      `}</style>
    </div>
  );
}
