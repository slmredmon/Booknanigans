/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, Save, Trash2 } from 'lucide-react';
import { Book } from '../types';
import { motion } from 'motion/react';

interface BookFormProps {
  book?: Book | null;
  onSave: (book: Partial<Book>) => void;
  onDelete?: (id: string) => void;
  onClose: () => void;
}

const COLORS = [
  '#4682B4', '#5F9EA0', // Metallic Blue / Cadet Blue
  '#DA70D6', '#FF69B4', // Metallic Pink / Orchid
  '#3CB371', '#2E8B57', // Metallic Green / Sea Green
  '#9370DB', '#8A2BE2', // Metallic Purple / Blue Violet
  '#FF7F50', '#FF6347', // Metallic Coral / Tomato
  '#C0C0C0', '#A9A9A9', // Metallic Silver / Dark Gray
  '#D4AF37', '#FFD700', // Metallic Gold
  '#20B2AA', '#48D1CC', // Metallic Teal
];

export default function BookForm({ book, onSave, onDelete, onClose }: BookFormProps) {
  const [title, setTitle] = useState(book?.title || '');
  const [author, setAuthor] = useState(book?.author || '');
  const [rating, setRating] = useState(book?.rating || 0);
  const [review, setReview] = useState(book?.review || '');
  const [coverColor, setCoverColor] = useState(book?.coverColor || COLORS[0]);
  const [status, setStatus] = useState<Book['status']>(book?.status || 'reading');
  const [month, setMonth] = useState(book?.month || new Date().toISOString().slice(0, 7));
  const [firstLine, setFirstLine] = useState(book?.firstLine || '');
  const [favoriteQuotes, setFavoriteQuotes] = useState(book?.favoriteQuotes || '');
  const [genre, setGenre] = useState(book?.genre || '');
  const [characters, setCharacters] = useState(book?.characters || '');
  const [whoShouldRead, setWhoShouldRead] = useState(book?.whoShouldRead || '');

  useEffect(() => {
    if (book) {
      setTitle(book.title || '');
      setAuthor(book.author || '');
      setRating(book.rating || 0);
      setReview(book.review || '');
      setCoverColor(book.coverColor || COLORS[0]);
      setStatus(book.status || 'reading');
      setMonth(book.month || new Date().toISOString().slice(0, 7));
      setFirstLine(book.firstLine || '');
      setFavoriteQuotes(book.favoriteQuotes || '');
      setGenre(book.genre || '');
      setCharacters(book.characters || '');
      setWhoShouldRead(book.whoShouldRead || '');
    }
  }, [book]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      title,
      author,
      rating,
      review,
      coverColor,
      status,
      month,
      firstLine,
      favoriteQuotes,
      genre,
      characters,
      whoShouldRead
    });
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
        className="bg-white rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="font-black text-xl text-slate-900">
            {book ? 'Edit Book' : 'Add New Book'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400">Title</label>
            <input 
              required
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all font-medium"
              placeholder="The Great Gatsby"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400">Author</label>
            <input 
              required
              type="text" 
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all font-medium"
              placeholder="F. Scott Fitzgerald"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400">Rating</label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`transition-colors ${rating >= star ? 'text-yellow-400' : 'text-slate-200'}`}
                  >
                    <StarIcon filled={rating >= star} />
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400">Month</label>
              <input 
                type="month" 
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none font-medium"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400">Status</label>
            <div className="flex flex-wrap gap-2">
              {(['reading', 'finished', 'wishlist', 'dnf'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatus(s)}
                  className={`px-4 py-2 rounded-full text-xs font-bold capitalize transition-all border ${
                    status === s 
                      ? 'bg-cyan-600 border-cyan-600 text-white shadow-lg shadow-cyan-100' 
                      : 'bg-white border-slate-200 text-slate-500 hover:border-cyan-300'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400">Spine Color</label>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCoverColor(c)}
                  className={`w-8 h-8 rounded-full border-2 transition-all relative overflow-hidden ${coverColor === c ? 'border-slate-900 scale-110 shadow-sm' : 'border-transparent hover:scale-110'}`}
                  style={{ backgroundColor: c }}
                >
                  <div className="absolute inset-0 bg-linear-to-tr from-black/20 via-transparent to-white/30 pointer-events-none opacity-60" />
                  <div className="absolute top-0 left-1/4 w-1/3 h-full bg-linear-to-r from-transparent via-white/40 to-transparent pointer-events-none mix-blend-overlay" />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400">First Line</label>
            <input 
              type="text" 
              value={firstLine}
              onChange={(e) => setFirstLine(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-cyan-600 focus:border-transparent outline-none transition-all font-medium italic text-slate-600"
              placeholder="The day that started it all..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400">Favorite Quotes</label>
            <textarea 
              value={favoriteQuotes}
              onChange={(e) => setFavoriteQuotes(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-cyan-600 focus:border-transparent outline-none transition-all font-medium min-h-[100px]"
              placeholder="Keep track of your favorite lines from this book."
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400">Genre</label>
            <input 
              type="text" 
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-cyan-600 focus:border-transparent outline-none transition-all font-medium"
              placeholder="e.g. Science Fiction, Mystery"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400">Notable Characters</label>
            <textarea 
              value={characters}
              onChange={(e) => setCharacters(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-cyan-600 focus:border-transparent outline-none transition-all font-medium min-h-[80px]"
              placeholder="List the main players..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400">Who Should Read This?</label>
            <textarea 
              value={whoShouldRead}
              onChange={(e) => setWhoShouldRead(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-cyan-600 focus:border-transparent outline-none transition-all font-medium min-h-[80px]"
              placeholder="What kind of reader would love this book?"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400">Summary & Review</label>
            <textarea 
              value={review}
              onChange={(e) => setReview(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-cyan-600 focus:border-transparent outline-none transition-all font-medium min-h-[120px]"
              placeholder="What did you think of the book?"
            />
          </div>

          <div className="flex gap-4 pt-4 pb-2">
            <button
              type="submit"
              className="flex-1 bg-cyan-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-100 hover:bg-cyan-700 transition-all"
            >
              <Save size={18} /> Save Book
            </button>
            {book && onDelete && (
              <button
                type="button"
                onClick={() => onDelete(book.id)}
                className="px-4 bg-rose-50 text-rose-600 rounded-2xl hover:bg-rose-100 transition-colors"
              >
                <Trash2 size={20} />
              </button>
            )}
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg 
      className={`w-6 h-6 ${filled ? 'fill-current' : 'fill-none stroke-current'}`} 
      strokeWidth="2" 
      viewBox="0 0 24 24" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
    </svg>
  );
}
