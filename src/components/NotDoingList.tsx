/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Plus, Check, Trash2 } from 'lucide-react';
import { NotDoingItem } from '../types';
import React, { useState } from 'react';

interface NotDoingListProps {
  items: NotDoingItem[];
  onAdd: (text: string) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function NotDoingList({ items, onAdd, onToggle, onDelete }: NotDoingListProps) {
  const [newText, setNewText] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newText.trim()) {
      onAdd(newText);
      setNewText('');
    }
  };

  return (
    <div className="bg-linear-to-br from-cyan-500 via-cyan-600 to-cyan-700 rounded-3xl p-8 text-white shadow-xl shadow-cyan-100 flex flex-col h-full min-h-[400px] relative overflow-hidden">
      {/* Metallic Sheen Overlay */}
      <div className="absolute inset-0 bg-linear-to-tr from-black/10 via-transparent to-white/30 pointer-events-none opacity-40" />
      
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div>
          <h3 className="font-black text-2xl uppercase tracking-tighter">Won't Get Done List</h3>
          <p className="text-white/80 text-sm italic font-medium mt-1">because I'm reading...</p>
        </div>
        <span className="text-4xl">📚</span>
      </div>

      <form onSubmit={handleAdd} className="mb-8 relative z-10">
        <input 
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          placeholder="What will you ignore today?"
          className="w-full bg-white/20 border border-white/30 rounded-2xl px-5 py-4 outline-none placeholder:text-white/60 font-bold text-sm focus:bg-white/30 transition-all pr-12"
        />
        <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 p-2 hover:bg-white/10 rounded-lg transition-colors">
          <Plus size={20} />
        </button>
      </form>

      <ul className="space-y-4 overflow-y-auto pr-2 relative z-10">
        {items.map((item) => (
          <motion.li 
            key={item.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center justify-between group"
          >
            <div 
              onClick={() => onToggle(item.id)}
              className={`flex items-center gap-4 cursor-pointer transition-all ${item.completed ? 'line-through opacity-60' : ''}`}
            >
              <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${item.completed ? 'bg-white border-white text-cyan-600' : 'border-white/40 hover:border-white'}`}>
                {item.completed && <Check size={14} strokeWidth={4} />}
              </div>
              <span className="font-bold text-lg">{item.text}</span>
            </div>
            <button 
              onClick={() => onDelete(item.id)}
              className="p-2 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/10 rounded-lg"
            >
              <Trash2 size={16} />
            </button>
          </motion.li>
        ))}
        {items.length === 0 && (
          <li className="text-center py-10 text-white/60 font-medium italic">
            You're remarkably productive today. Maybe read more?
          </li>
        )}
      </ul>
    </div>
  );
}
