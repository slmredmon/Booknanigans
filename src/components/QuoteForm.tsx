/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Save } from 'lucide-react';
import { motion } from 'motion/react';
import { Quote } from '../types';

interface QuoteFormProps {
  quote?: Quote | null;
  onSave: (text: string, bookTitle: string, author: string, id?: string) => void;
  onDelete?: (id: string) => void;
  onClose: () => void;
}

export default function QuoteForm({ quote, onSave, onDelete, onClose }: QuoteFormProps) {
  const [text, setText] = useState(quote?.text || '');
  const [bookTitle, setBookTitle] = useState(quote?.bookTitle || '');
  const [author, setAuthor] = useState(quote?.author || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(text, bookTitle, author, quote?.id);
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
            {quote ? 'Edit Quote' : 'Add Favorite Quote'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400">The Quote</label>
            <textarea 
              required
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-cyan-600 outline-none transition-all font-serif italic text-lg min-h-[100px]"
              placeholder="What moved you?"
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
              placeholder="The Song of Achilles"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400">Author</label>
            <input 
              required
              type="text" 
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-cyan-600 outline-none transition-all font-medium"
              placeholder="Madeline Miller"
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              className="flex-1 bg-cyan-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-100 hover:bg-cyan-700 transition-all"
            >
              <Save size={18} /> {quote ? 'Update' : 'Save'} Quote
            </button>
            {quote && onDelete && (
              <button
                type="button"
                onClick={() => onDelete(quote.id)}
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
