/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Plus, ChevronRight, Layers, Pencil, Trash2 } from 'lucide-react';
import { Series } from '../types';

interface SeriesTrackerProps {
  series: Series[];
  onAdd: () => void;
  onEdit: (series: Series) => void;
  onDelete: (id: string) => void;
  onUpdateProgress: (id: string, delta: number) => void;
  onSelectAuthor: (author: string) => void;
}

export default function SeriesTracker({ series, onAdd, onEdit, onDelete, onUpdateProgress, onSelectAuthor }: SeriesTrackerProps) {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 h-full">
      <div className="flex justify-between items-center mb-8">
        <h3 className="font-black text-2xl text-slate-900 flex items-center gap-3">
          <Layers className="text-cyan-600" /> Series Tracker
        </h3>
        <button 
          onClick={onAdd}
          className="bg-cyan-600 text-white px-5 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-cyan-700 transition-all shadow-lg shadow-cyan-100"
        >
          <Plus size={18} /> New Series
        </button>
      </div>

      <div className="space-y-6">
        {series.map((s) => {
          const progress = (s.booksRead / s.totalBooks) * 100;
          return (
            <div key={s.id} className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <button 
                    onClick={() => onSelectAuthor(s.author)}
                    className="text-lg font-black text-cyan-600 tracking-tight hover:underline text-left block mb-1"
                  >
                    {s.author}
                  </button>
                  <h4 className="font-bold text-xs text-slate-400 uppercase tracking-widest leading-tight">{s.title}</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                    {s.booksRead} of {s.totalBooks} books read
                  </p>
                </div>
                <div className="flex gap-2 shrink-0 items-start">
                  <button 
                    onClick={() => onEdit(s)}
                    className="p-2 hover:bg-slate-200 rounded-lg text-slate-300 hover:text-cyan-600 transition-colors"
                    title="Edit"
                  >
                    <Pencil size={14} />
                  </button>
                  <button 
                    onClick={() => onDelete(s.id)}
                    className="p-2 hover:bg-rose-50 rounded-lg text-slate-300 hover:text-rose-600 transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={14} />
                  </button>
                  <div className="flex gap-1">
                    <button 
                      onClick={() => onUpdateProgress(s.id, -1)}
                      className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 text-slate-600 font-bold"
                    >
                      -
                    </button>
                    <button 
                      onClick={() => onUpdateProgress(s.id, 1)}
                      className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 text-slate-600 font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="relative h-4 bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className={`h-full ${progress === 100 ? 'bg-emerald-500' : 'bg-cyan-600'}`}
                />
              </div>
              
              {progress === 100 && (
                <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mt-2 flex items-center gap-1">
                   Series Completed! 🎉
                </p>
              )}
            </div>
          );
        })}
        {series.length === 0 && (
          <div className="py-20 text-center border-2 border-dashed border-slate-100 rounded-3xl">
            <p className="text-slate-400 font-bold italic">No series tracked yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
