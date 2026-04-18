import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, ArrowLeft, Trophy, AlertCircle, Sparkles, RefreshCw } from 'lucide-react';

interface GameProps {
  onPageChange: (page: string) => void;
}

type WasteType = 'wet' | 'dry' | 'hazardous';

interface WasteItem {
  id: number;
  name: string;
  type: WasteType;
  icon: string;
}

const ITEMS: WasteItem[] = [
  { id: 1, name: 'Banana Peel', type: 'wet', icon: '🍌' },
  { id: 2, name: 'Plastic Bottle', type: 'dry', icon: '🥤' },
  { id: 3, name: 'Used Battery', type: 'hazardous', icon: '🔋' },
  { id: 4, name: 'Apple Core', type: 'wet', icon: '🍎' },
  { id: 5, name: 'Cardboard Box', type: 'dry', icon: '📦' },
  { id: 6, name: 'Broken Glass', type: 'hazardous', icon: '🍷' },
  { id: 7, name: 'Tea Leaves', type: 'wet', icon: '🍃' },
  { id: 8, name: 'Newspaper', type: 'dry', icon: '📰' },
  { id: 9, name: 'Paint Can', type: 'hazardous', icon: '🎨' },
  { id: 10, name: 'Coffee Grounds', type: 'wet', icon: '☕' },
  { id: 11, name: 'Aluminum Can', type: 'dry', icon: '🥫' },
  { id: 12, name: 'Expired Medicine', type: 'hazardous', icon: '💊' },
  { id: 13, name: 'Egg Shells', type: 'wet', icon: '🥚' },
  { id: 14, name: 'Plastic Bag', type: 'dry', icon: '🛍️' },
  { id: 15, name: 'Broken Bulb', type: 'hazardous', icon: '💡' },
  { id: 16, name: 'Old Phone', type: 'hazardous', icon: '📱' },
  { id: 17, name: 'Rotten Tomato', type: 'wet', icon: '🍅' },
  { id: 18, name: 'Old Clothes', type: 'dry', icon: '👕' },
];

export const Game: React.FC<GameProps> = ({ onPageChange }) => {
  const [items, setItems] = useState<WasteItem[]>([...ITEMS].sort(() => Math.random() - 0.5));
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' | null }>({ text: '', type: null });
  const [gameOver, setGameOver] = useState(false);

  const handleDragStart = (e: React.DragEvent, item: WasteItem) => {
    e.dataTransfer.setData('itemId', item.id.toString());
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // allow dropping
  };

  const handleDrop = (e: React.DragEvent, binType: WasteType) => {
    e.preventDefault();
    const itemId = parseInt(e.dataTransfer.getData('itemId'));
    const item = items.find(i => i.id === itemId);

    if (!item) return;

    if (item.type === binType) {
      setScore(s => s + 10);
      setMessage({ text: `Great job! ${item.name} belongs in ${binType} waste.`, type: 'success' });
      const newItems = items.filter(i => i.id !== itemId);
      setItems(newItems);
      if (newItems.length === 0) {
        setGameOver(true);
      }
    } else {
      setScore(s => Math.max(0, s - 5));
      setMessage({ text: `Oops! ${item.name} is not ${binType} waste.`, type: 'error' });
    }

    setTimeout(() => {
      setMessage({ text: '', type: null });
    }, 2500);
  };

  // Helper for mobile taps
  const [selectedItem, setSelectedItem] = useState<WasteItem | null>(null);

  const handleBinClick = (binType: WasteType) => {
    if (!selectedItem) {
      setMessage({ text: 'Please select an item first!', type: 'error' });
      setTimeout(() => setMessage({ text: '', type: null }), 1500);
      return;
    }

    if (selectedItem.type === binType) {
      setScore(s => s + 10);
      setMessage({ text: `Great job! ${selectedItem.name} belongs in ${binType} waste.`, type: 'success' });
      const newItems = items.filter(i => i.id !== selectedItem.id);
      setItems(newItems);
      setSelectedItem(null);
      if (newItems.length === 0) setGameOver(true);
    } else {
      setScore(s => Math.max(0, s - 5));
      setMessage({ text: `Oops! ${selectedItem.name} is not ${binType} waste.`, type: 'error' });
      setSelectedItem(null);
    }
  };

  const resetGame = () => {
    setItems([...ITEMS].sort(() => Math.random() - 0.5));
    setScore(0);
    setGameOver(false);
    setMessage({ text: '', type: null });
    setSelectedItem(null);
  };

  return (
    <div className="min-h-screen bg-bg pt-24 pb-12">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={() => onPageChange('home')}
            className="flex items-center gap-2 text-muted hover:text-primary transition-colors"
          >
            <ArrowLeft size={20} /> Back to Home
          </button>
          <div className="bg-surface border border-white/10 px-6 py-2 rounded-full font-head font-bold text-xl flex items-center gap-2 shadow-xl">
            <Trophy className="text-yellow-400" size={24} /> 
            Score: <span className="text-primary">{score}</span>
          </div>
        </div>

        <div className="text-center mb-12">
          <span className="section-tag flex items-center justify-center gap-2 mx-auto mb-4 w-max">
            <Sparkles size={16} /> Eco Warrior
          </span>
          <h1 className="font-head text-4xl md:text-6xl font-extrabold mb-4">Waste Segregation Game</h1>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Drag and drop the items into the correct bins or tap an item then tap a bin! Keep our city clean and learn how to segregate waste.
          </p>
        </div>

        {/* Message Alert */}
        <AnimatePresence>
          {message.text && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`fixed top-32 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full font-bold shadow-2xl flex items-center gap-2 ${
                message.type === 'success' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'
              }`}
            >
              <AlertCircle size={20} /> {message.text}
            </motion.div>
          )}
        </AnimatePresence>

        {!gameOver ? (
          <div className="flex flex-col lg:flex-row gap-12 mt-12 items-center justify-center">
            {/* Items Area */}
            <div className="w-full lg:w-1/3 bg-surface/50 border border-white/5 rounded-3xl p-8 min-h-[400px]">
              <h3 className="font-head text-xl font-bold mb-6 text-center text-white/80">Sort the Waste</h3>
              <div className="flex flex-wrap gap-4 justify-center">
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      draggable
                      onDragStart={(e: any) => handleDragStart(e, item)}
                      onClick={() => setSelectedItem(item)}
                      className={`cursor-grab active:cursor-grabbing w-24 h-24 bg-card border-2 rounded-2xl flex flex-col items-center justify-center gap-2 hover:scale-105 transition-all shadow-lg ${
                        selectedItem?.id === item.id ? 'border-primary shadow-primary/30 scale-110' : 'border-white/10 hover:border-primary/50'
                      }`}
                    >
                      <span className="text-4xl">{item.icon}</span>
                      <span className="text-[10px] font-bold text-muted text-center leading-tight px-1">{item.name}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Bins Area */}
            <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Wet Bin */}
              <div 
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, 'wet')}
                onClick={() => handleBinClick('wet')}
                className="bg-green-500/10 border-2 border-green-500/30 rounded-3xl p-8 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-green-500/20 transition-all min-h-[300px]"
              >
                <div className="w-20 h-20 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center mb-4">
                  <Trash2 size={40} />
                </div>
                <h3 className="font-head text-2xl font-bold text-green-400">Wet Waste</h3>
                <p className="text-sm text-green-400/60 text-center">Food scraps, organic materials, biodegradable.</p>
              </div>

              {/* Dry Bin */}
              <div 
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, 'dry')}
                onClick={() => handleBinClick('dry')}
                className="bg-blue-500/10 border-2 border-blue-500/30 rounded-3xl p-8 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-blue-500/20 transition-all min-h-[300px]"
              >
                <div className="w-20 h-20 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center mb-4">
                  <Trash2 size={40} />
                </div>
                <h3 className="font-head text-2xl font-bold text-blue-400">Dry Waste</h3>
                <p className="text-sm text-blue-400/60 text-center">Paper, plastic, glass, metal, non-biodegradable.</p>
              </div>

              {/* Hazardous Bin */}
              <div 
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, 'hazardous')}
                onClick={() => handleBinClick('hazardous')}
                className="bg-red-500/10 border-2 border-red-500/30 rounded-3xl p-8 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-red-500/20 transition-all min-h-[300px]"
              >
                <div className="w-20 h-20 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center mb-4">
                  <Trash2 size={40} />
                </div>
                <h3 className="font-head text-2xl font-bold text-red-400">Hazardous</h3>
                <p className="text-sm text-red-400/60 text-center">Batteries, chemicals, e-waste, paints.</p>
              </div>
            </div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-surface border border-white/5 rounded-3xl p-12 text-center max-w-lg mx-auto shadow-2xl mt-12"
          >
            <div className="w-24 h-24 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Trophy size={48} />
            </div>
            <h2 className="font-head text-4xl font-extrabold mb-4">Game Over!</h2>
            <p className="text-xl text-muted mb-8">You scored <strong className="text-primary text-2xl">{score}</strong> points!</p>
            <button 
              onClick={resetGame}
              className="btn btn-primary w-full flex items-center justify-center gap-2 text-lg py-4"
            >
              <RefreshCw size={20} /> Play Again
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};
