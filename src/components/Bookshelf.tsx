/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Plus, Star } from 'lucide-react';
import { Book } from '../types';

interface BookshelfProps {
  books: Book[];
  onAddBook: () => void;
  onSelectBook: (book: Book) => void;
}

export default function Bookshelf({ books, onAddBook, onSelectBook }: BookshelfProps) {
  // Sort books for the shelf? Maybe by added date or title.
  
  return (
    <section className="mb-10">
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h3 className="font-black text-2xl text-slate-900">Currently Reading</h3>
            <p className="text-slate-500 font-medium">Click on a spine to view details or edit.</p>
          </div>
          <div className="flex gap-2">
            <span className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-full text-xs font-bold text-slate-600">
              Total: {books.length} Books
            </span>
          </div>
        </div>
        
        {/* Physical Shelf Representation */}
        <div className="relative pt-12 pb-4">
          <div className="flex items-end gap-1 px-4 mb-[2px] min-h-[220px]">
            {books.map((book) => (
              <motion.div
                key={book.id}
                whileHover={{ y: -12 }}
                onClick={() => onSelectBook(book)}
                className="group relative cursor-pointer"
              >
                <div 
                  className={`w-10 h-48 sm:w-12 sm:h-52 rounded-t-lg shadow-inner flex items-center justify-center overflow-hidden border-r relative brightness-95 group-hover:brightness-105 transition-all outline-none`}
                  style={{ 
                    backgroundColor: book.coverColor,
                    borderColor: 'rgba(0,0,0,0.1)',
                    height: `${140 + (book.title.length % 60)}px` // Vary height slightly
                  }}
                >
                  {/* Metallic Sheen Overlay */}
                  <div className="absolute inset-0 bg-linear-to-tr from-black/20 via-transparent to-white/30 pointer-events-none opacity-60" />
                  <div className="absolute top-0 left-1/4 w-1/3 h-full bg-linear-to-r from-transparent via-white/40 to-transparent pointer-events-none mix-blend-overlay" />
                  
                  <span className="rotate-90 whitespace-nowrap text-white font-bold text-[11px] uppercase tracking-tighter drop-shadow-md">
                    {book.title}
                  </span>
                  
                  {book.rating > 4 && (
                    <div className="absolute top-2 left-1/2 -translate-x-1/2">
                      <Star size={10} className="text-yellow-300 fill-yellow-300" />
                    </div>
                  )}
                </div>
                
                {/* Tooltip on hover */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 pointer-events-none">
                  {book.author}
                </div>
              </motion.div>
            ))}

            <button 
              onClick={onAddBook}
              className="flex-1 flex flex-col items-center justify-center h-48 border-2 border-dashed border-slate-200 rounded-xl ml-4 hover:bg-slate-50 transition-colors group"
            >
              <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Plus size={20} />
              </div>
              <span className="text-xs font-bold text-slate-400 mt-2 uppercase tracking-tight">Add New Book</span>
            </button>
          </div>
          
          {/* The Shelf Board */}
          <div className="w-full h-5 bg-slate-200 rounded-full shadow-md relative overflow-hidden">
             <div className="absolute inset-0 bg-linear-to-b from-black/5 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
