/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Save } from 'lucide-react';
import { motion } from 'motion/react';
import { FirstLine } from '../types';

interface FirstLineFormProps {
  line?: FirstLine | null;
  onSave: (text: string, bookTitle: string, id?: string) => void;
  onDelete?: (id: string) => void;
  onClose: () => void;
}

export default function FirstLineForm({ line, onSave, onDelete, onClose }: FirstLineFormProps) {
  const [text, setText] = useState(line?.text || '');
  const [bookTitle, setBookTitle] = useState(line?.bookTitle || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(text, bookTitle, line?.id);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl w-full max-w-md shadow-2xl p-8"
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="font-black text-xl text-slate-900 uppercase tracking-tight">
            {line ? 'Edit First Line' : 'Add Masterful First Line'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400">The First Line</label>
            <textarea 
              required
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-cyan-600 outline-none transition-all font-serif italic text-lg min-h-[100px]"
              placeholder="It was a dark and stormy night..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400">Book Title</label>
            <input 
              required
              type="text" 
              value={bookTitle}
              onChange={(e) => setBookTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-cyan-600 outline-none transition-all font-medium"
              placeholder="Pride and Prejudice"
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              className="flex-1 bg-cyan-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-100 hover:bg-cyan-700 transition-all font-sans"
            >
              <Save size={18} /> {line ? 'Update' : 'Save'} First Line
            </button>
            {line && onDelete && (
              <button
                type="button"
                onClick={() => onDelete(line.id)}
                className="px-6 bg-rose-50 text-rose-600 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-rose-100 transition-all"
              >
                Delete
              </button>
            )}
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
