/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Quote as QuoteIcon, Plus, Pencil } from 'lucide-react';
import { Quote } from '../types';

interface QuotesListProps {
  quotes: Quote[];
  onAdd: () => void;
  onEdit: (quote: Quote) => void;
}

export default function QuotesList({ quotes, onAdd, onEdit }: QuotesListProps) {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
      <div className="flex justify-between items-center mb-8">
        <h3 className="font-black text-2xl text-slate-900">Favorite Quotes</h3>
        <button 
          onClick={onAdd}
          className="p-3 bg-cyan-600 text-white rounded-xl shadow-lg shadow-cyan-100 hover:bg-cyan-700 transition-all"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {quotes.map((quote) => (
          <motion.div 
            key={quote.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col relative"
          >
            <QuoteIcon size={24} className="text-cyan-200 absolute top-4 right-4" />
            <p className="font-serif italic text-slate-700 text-lg leading-relaxed mb-4">
              "{quote.text}"
            </p>
            <div className="mt-auto pt-4 border-t border-slate-200 flex justify-between items-center gap-4">
              <div className="flex flex-col">
                <span className="font-black text-xs uppercase tracking-widest text-slate-400">
                  {quote.bookTitle || 'Unknown'}
                </span>
                <span className="text-xs font-bold text-cyan-600">
                  {quote.author}
                </span>
              </div>
              {!quote.id.startsWith('book-quote-') && (
                <button 
                  onClick={() => onEdit(quote)}
                  className="p-2 hover:bg-slate-200 rounded-lg text-slate-400 hover:text-cyan-600 transition-colors"
                >
                  <Pencil size={14} />
                </button>
              )}
            </div>
          </motion.div>
        ))}
        {quotes.length === 0 && (
          <div className="col-span-full py-20 text-center">
            <p className="text-slate-400 font-medium italic">No quotes added yet. Highlight something beautiful!</p>
          </div>
        )}
      </div>
    </div>
  );
}
