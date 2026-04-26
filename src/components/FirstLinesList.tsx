/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { BookOpen, Plus, Pencil } from 'lucide-react';
import { FirstLine } from '../types';

interface FirstLinesListProps {
  lines: FirstLine[];
  onAdd: () => void;
  onEdit: (line: FirstLine) => void;
}

export default function FirstLinesList({ lines, onAdd, onEdit }: FirstLinesListProps) {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
      <div className="flex justify-between items-center mb-8">
        <h3 className="font-black text-2xl text-slate-900">Legendary First Lines</h3>
        <button 
          onClick={onAdd}
          className="p-3 bg-cyan-600 text-white rounded-xl shadow-lg shadow-cyan-100 hover:bg-cyan-700 transition-all"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {lines.map((line) => (
          <motion.div 
            key={line.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col relative"
          >
            <BookOpen size={24} className="text-cyan-200 absolute top-4 right-4" />
            <p className="text-xl font-serif font-medium text-slate-900 italic leading-snug mb-4">
              "{line.text}"
            </p>
            <div className="mt-auto pt-4 border-t border-slate-200 flex justify-between items-center gap-4">
              <span className="font-black text-xs uppercase tracking-widest text-slate-400">
                {line.bookTitle}
              </span>
              {!line.id.startsWith('book-firstline-') && (
                <button 
                  onClick={() => onEdit(line)}
                  className="p-2 hover:bg-slate-200 rounded-lg text-slate-400 hover:text-cyan-600 transition-colors"
                >
                  <Pencil size={14} />
                </button>
              )}
            </div>
          </motion.div>
        ))}
        {lines.length === 0 && (
          <div className="col-span-full py-20 text-center">
            <p className="text-slate-400 font-medium italic">"Every story needs a beginning..."</p>
          </div>
        )}
      </div>
    </div>
  );
}
