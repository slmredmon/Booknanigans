/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Book as BookIcon, 
  Library, 
  Quote as QuoteIcon, 
  ListOrdered, 
  Calendar, 
  XSquare, 
  Plus,
  Search,
  BookOpen,
  Filter,
  BarChart3,
  Star,
  ChevronRight
} from 'lucide-react';
import { useState, useMemo, useEffect } from 'react';
import React from 'react';
import { Book, Quote, FirstLine, Series, NotDoingItem } from './types';
import Bookshelf from './components/Bookshelf';
import BookForm from './components/BookForm';
import QuoteForm from './components/QuoteForm';
import SeriesForm from './components/SeriesForm';
import FirstLineForm from './components/FirstLineForm';
import QuotesList from './components/QuotesList';
import FirstLinesList from './components/FirstLinesList';
import NotDoingList from './components/NotDoingList';
import SeriesTracker from './components/SeriesTracker';

// --- MOCK DATA ---
const INITIAL_BOOKS: Book[] = [
  { 
    id: '1', 
    title: 'Mountain Murder Threat', 
    author: 'Shannon Redmon', 
    rating: 5, 
    review: 'A thrilling mystery that kept me on the edge of my seat. The setting was incredibly atmospheric, and the romance subplot added a nice touch of warmth to a dark story.', 
    coverColor: '#4682B4', 
    status: 'reading', 
    month: '2026-04',
    genre: 'Romantic Suspense',
    characters: 'Bridgett Monroe: A veterinarian fleeing her past.\nOfficer Dalton: The protective local cop.',
    whoShouldRead: 'Readers who love clean romance and edge-of-your-seat suspenseful mysteries.'
  },
];

const INITIAL_QUOTES: Quote[] = [
  { id: '1', text: 'The circus arrives without warning.', bookTitle: 'The Night Circus', author: 'Erin Morgenstern' },
  { id: '2', text: 'He is half my soul, as the poets say.', bookTitle: 'The Song of Achilles', author: 'Madeline Miller' },
];

const INITIAL_FIRST_LINES: FirstLine[] = [
  { id: '1', text: 'When I was born, the name for what I was did not exist.', bookTitle: 'Circe' },
  { id: '2', text: 'Marianne answers the door while Connell is still ringing the bell.', bookTitle: 'Normal People' },
];

const INITIAL_NOT_DOING: NotDoingItem[] = [
  { id: '1', text: 'Laundry', completed: true },
  { id: '2', text: 'Dinner Prep', completed: true },
  { id: '3', text: 'Responding to Emails', completed: true },
  { id: '4', text: 'Finishing the Chapter', completed: false },
];

const INITIAL_SERIES: Series[] = [
  { id: '1', title: 'The Poppy War', author: 'R.F. Kuang', totalBooks: 3, booksRead: 1 },
  { id: '2', title: 'Wayward Children', author: 'Seanan McGuire', totalBooks: 9, booksRead: 4 },
];

// --- COMPONENTS ---

function Sidebar() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: '/', icon: <BookIcon size={20} />, label: 'Bookshelf', color: 'cyan' },
    { path: '/library', icon: <Library size={20} />, label: 'My Library', color: 'cyan' },
    { path: '/reviews', icon: <BookOpen size={20} />, label: 'Book Reviews', color: 'cyan' },
    { path: '/quotes', icon: <QuoteIcon size={20} />, label: 'Favorite Quotes', color: 'cyan' },
    { path: '/first-lines', icon: <QuoteIcon size={20} />, label: 'First Lines', color: 'cyan' },
    { path: '/series', icon: <ListOrdered size={20} />, label: 'Series Tracker', color: 'cyan' },
    { path: '/monthly', icon: <Calendar size={20} />, label: 'Monthly Stats', color: 'cyan' },
    { path: '/not-doing', icon: <XSquare size={20} />, label: "Won't Get Done List", color: 'cyan' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-indigo-50 flex flex-col p-6 h-screen sticky top-0 shrink-0">
      <Link to="/" className="flex items-center gap-3 mb-10 hover:opacity-80 transition-opacity">
        <div className="w-10 h-10 bg-cyan-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-cyan-200/50">B</div>
        <h1 className="font-black text-xl tracking-tight text-indigo-950 uppercase">Booknanigans</h1>
      </Link>
      
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
              isActive(item.path)
                ? 'bg-cyan-50 text-cyan-600'
                : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
            }`}
          >
            {item.icon} {item.label}
          </Link>
        ))}
      </nav>

      <div className="mt-auto p-4 bg-cyan-900 rounded-2xl text-white shadow-xl shadow-cyan-100">
        <p className="text-xs uppercase tracking-widest opacity-60 mb-2 font-bold">Reading Goal</p>
        <div className="flex justify-between items-end mb-2">
          <span className="text-2xl font-black">12 / 24</span>
          <span className="text-xs font-bold">50%</span>
        </div>
        <div className="w-full bg-cyan-800 h-1.5 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '50%' }}
            className="bg-yellow-400 h-full"
          />
        </div>
      </div>
    </aside>
  );
}

const PageTransition = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="p-8 max-w-6xl mx-auto w-full"
  >
    {children}
  </motion.div>
);

export default function App() {
  const navigate = useNavigate();
  const [books, setBooks] = useState<Book[]>(INITIAL_BOOKS);
  const [quotes, setQuotes] = useState<Quote[]>(INITIAL_QUOTES);
  const [firstLines, setFirstLines] = useState<FirstLine[]>(INITIAL_FIRST_LINES);
  const [notDoing, setNotDoing] = useState<NotDoingItem[]>(INITIAL_NOT_DOING);
  const [series, setSeries] = useState<Series[]>(INITIAL_SERIES);
  
  const [editingBook, setEditingBook] = useState<Book | null | 'new'>(null);
  const [editingQuote, setEditingQuote] = useState<Quote | null | 'new'>(null);
  const [editingFirstLine, setEditingFirstLine] = useState<FirstLine | null | 'new'>(null);
  const [editingSeries, setEditingSeries] = useState<Series | null | 'new'>(null);

  const [activeLibraryTab, setActiveLibraryTab] = useState<'all' | 'reading' | 'finished' | 'wishlist' | 'dnf'>('all');
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));

  // Handlers
  const handleSaveBook = (bookData: Partial<Book>) => {
    if (editingBook === 'new') {
      const newBook: Book = {
        id: Math.random().toString(36).substr(2, 9),
        title: '', author: '', rating: 0, review: '', coverColor: '#indigo-600', status: 'reading',
        ...bookData
      } as Book;
      setBooks([...books, newBook]);
    } else if (editingBook) {
      setBooks(books.map(b => b.id === editingBook.id ? { ...b, ...bookData } : b));
    }
    setEditingBook(null);
  };

  const handleDeleteBook = (id: string) => {
    setBooks(books.filter(b => b.id !== id));
    setEditingBook(null);
  };

  const handleDeleteSeries = (id: string) => {
    setSeries(series.filter(s => s.id !== id));
    setEditingSeries(null);
  };

  const filteredLibraryBooks = useMemo(() => {
    if (activeLibraryTab === 'all') return books;
    return books.filter(b => b.status === activeLibraryTab);
  }, [books, activeLibraryTab]);

  const uniqueMonths = useMemo(() => {
    const months = new Set(books.map(b => b.month).filter(Boolean));
    months.add(new Date().toISOString().slice(0, 7));
    return Array.from(months).sort().reverse();
  }, [books]);

  return (
      <div className="flex min-h-screen bg-[#FAF9F6] text-slate-800 font-sans">
        <Sidebar />
        <main className="flex-1 overflow-x-hidden">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={
                <PageTransition>
                  <header className="flex justify-between items-end mb-10">
                    <div>
                      <h2 className="text-4xl font-black text-cyan-600 tracking-tight">Your Bookshelf</h2>
                      <p className="text-slate-500 font-medium text-lg mt-1">Organize your current adventures.</p>
                    </div>
                    <button 
                      onClick={() => setEditingBook('new')}
                      className="bg-cyan-600 text-white px-8 py-3.5 rounded-full font-black uppercase tracking-widest text-xs shadow-xl shadow-cyan-100 hover:bg-cyan-700 hover:-translate-y-0.5 transition-all flex items-center gap-2"
                    >
                      <Plus size={18} /> Add New Book
                    </button>
                  </header>

                  <Bookshelf 
                    books={books.filter(b => b.status === 'reading' || b.status === 'finished')}
                    onAddBook={() => setEditingBook('new')}
                    onSelectBook={(book) => setEditingBook(book)}
                  />

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                        <div className="flex justify-between items-center mb-6">
                           <h4 className="font-black text-xs uppercase tracking-widest text-slate-400 flex items-center gap-2">
                            Recent Reviews Spotlight
                          </h4>
                          <Link to="/reviews" className="text-xs font-black text-cyan-600 uppercase hover:underline">View All</Link>
                        </div>
                        <div className="space-y-4">
                          {books.filter(b => b.status === 'finished' && b.review).slice(-2).map(b => (
                            <div key={b.id} className="bg-indigo-50/50 p-6 rounded-2xl border border-indigo-100/50">
                              <div className="flex justify-between items-center mb-3">
                                <h5 className="font-black text-slate-900">{b.title}</h5>
                                <div className="flex text-yellow-500 text-sm">
                                  {Array.from({ length: 5 }).map((_, i) => (
                                    <Star key={i} size={14} className={i < b.rating ? 'fill-current' : 'text-slate-200'} />
                                  ))}
                                </div>
                              </div>
                              <p className="text-slate-600 italic text-sm line-clamp-3">"{b.review}"</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="h-full">
                       <NotDoingList 
                        items={notDoing}
                        onAdd={(text) => setNotDoing([...notDoing, { id: Math.random().toString(), text, completed: false }])}
                        onToggle={(id) => setNotDoing(notDoing.map(i => i.id === id ? { ...i, completed: !i.completed } : i))}
                        onDelete={(id) => setNotDoing(notDoing.filter(i => i.id !== id))}
                      />
                    </div>
                  </div>
                </PageTransition>
              } />

              <Route path="/library" element={
                <PageTransition>
                   <header className="mb-10">
                    <h2 className="text-4xl font-black text-slate-900 tracking-tight">My Library</h2>
                    <div className="flex flex-wrap gap-3 mt-6">
                      {(['all', 'reading', 'finished', 'wishlist', 'dnf'] as const).map(tab => (
                        <button 
                          key={tab}
                          onClick={() => setActiveLibraryTab(tab)}
                          className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                            activeLibraryTab === tab 
                              ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-100' 
                              : 'bg-white text-slate-400 border border-slate-100 hover:text-slate-600'
                          }`}
                        >
                          {tab === 'dnf' ? 'DNF' : tab}
                        </button>
                      ))}
                    </div>
                  </header>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredLibraryBooks.map(book => (
                      <motion.div 
                        key={book.id}
                        whileHover={{ y: -5 }}
                        onClick={() => setEditingBook(book)}
                        className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 cursor-pointer group"
                      >
                        <div className="flex gap-4">
                          <div 
                            className="w-16 h-24 rounded-lg shadow-md flex-shrink-0 relative overflow-hidden"
                            style={{ backgroundColor: book.coverColor }}
                          >
                            <div className="absolute inset-0 bg-linear-to-tr from-black/20 via-transparent to-white/30 pointer-events-none opacity-60" />
                            <div className="absolute top-0 left-1/4 w-1/3 h-full bg-linear-to-r from-transparent via-white/40 to-transparent pointer-events-none mix-blend-overlay" />
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <h4 className="font-black text-cyan-600 leading-tight group-hover:text-cyan-700 transition-colors uppercase tracking-tight text-lg">{book.author}</h4>
                              <div className="flex text-yellow-400">
                                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={10} className={i < book.rating ? 'fill-current' : 'text-slate-200'} />)}
                              </div>
                            </div>
                            <p className="text-slate-400 text-xs font-bold mt-1 uppercase tracking-widest">{book.title}</p>
                            <span className={`inline-block mt-3 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                              book.status === 'reading' ? 'bg-sky-50 text-sky-600' :
                              book.status === 'finished' ? 'bg-emerald-50 text-emerald-600' : 
                              book.status === 'dnf' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'
                            }`}>
                              {book.status === 'dnf' ? 'Did Not Finish' : book.status}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                    {filteredLibraryBooks.length === 0 && (
                       <div className="col-span-full py-20 text-center bg-white rounded-3xl border-2 border-dashed border-slate-100 italic text-slate-400">
                         No books found in this category.
                       </div>
                    )}
                  </div>
                </PageTransition>
              } />

              <Route path="/reviews" element={
                <PageTransition>
                  <header className="mb-10 flex justify-between items-center">
                    <div>
                      <h2 className="text-4xl font-black text-slate-900 tracking-tight">Book Reviews</h2>
                      <p className="text-slate-500 font-medium text-lg mt-1">Deep dives into your literary journeys.</p>
                    </div>
                    <button 
                      onClick={() => setEditingBook('new')}
                      className="p-3 bg-cyan-600 text-white rounded-xl shadow-lg shadow-cyan-100 hover:bg-cyan-700 transition-all"
                    >
                      <Plus size={20} />
                    </button>
                  </header>

                  <div className="space-y-8">
                    {books.filter(b => b.review).map(book => (
                      <div key={book.id} className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm flex flex-col gap-6">
                          <div className="flex-1">
                            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                              <div>
                                <h3 className="font-black text-3xl text-cyan-600 tracking-tight leading-none mb-1">{book.author}</h3>
                                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">{book.title}</p>
                              </div>
                              <div className="flex items-center gap-4">
                                <div className="flex text-yellow-400">
                                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={18} className={i < book.rating ? 'fill-current' : 'text-slate-200 shadow-sm'} />)}
                                </div>
                                <button 
                                  onClick={() => setEditingBook(book)}
                                  className="text-xs font-black uppercase tracking-widest bg-slate-50 text-slate-500 px-4 py-2 rounded-full hover:bg-slate-100 transition-colors"
                                >
                                  Edit Review
                                </button>
                              </div>
                            </div>
                            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100/50">
                              <p className="text-slate-700 leading-relaxed font-serif italic text-lg">"{book.review}"</p>
                            </div>
                            {book.firstLine && (
                              <div className="mt-4 px-6 py-4 bg-slate-50 border-l-4 border-cyan-600 rounded-r-2xl">
                                <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">First Line</p>
                                <p className="text-slate-600 italic font-serif">"{book.firstLine}"</p>
                              </div>
                            )}
                            {book.favoriteQuotes && (
                              <div className="mt-4 px-6 py-4 bg-slate-50 border-l-4 border-cyan-400 rounded-r-2xl">
                                <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Favorite Quotes</p>
                                <p className="text-slate-600 whitespace-pre-wrap italic font-serif">"{book.favoriteQuotes}"</p>
                              </div>
                            )}
                            <div className="mt-4 flex flex-wrap gap-4">
                               <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-3 py-1 bg-white border border-slate-100 rounded-full">Finished {new Date(book.month || '').toLocaleDateString('default', { month: 'long', year: 'numeric' })}</span>
                               {book.genre && (
                                 <span className="text-[10px] font-black uppercase tracking-widest text-cyan-600 px-3 py-1 bg-cyan-50 border border-cyan-100 rounded-full">{book.genre}</span>
                               )}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                              {book.characters && (
                                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs">
                                  <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3 block">Notable Characters</p>
                                  <div className="text-slate-700 whitespace-pre-wrap leading-relaxed">{book.characters}</div>
                                </div>
                              )}
                              {book.whoShouldRead && (
                                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs">
                                  <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3 block">Who Should Read This?</p>
                                  <div className="text-slate-700 whitespace-pre-wrap leading-relaxed italic">"{book.whoShouldRead}"</div>
                                </div>
                              )}
                            </div>
                          </div>
                      </div>
                    ))}
                  </div>
                </PageTransition>
              } />

              <Route path="/quotes" element={
                <PageTransition>
                  <QuotesList 
                    quotes={[
                      ...quotes,
                      ...books.filter(b => b.favoriteQuotes).map(b => ({
                        id: `book-quote-${b.id}`,
                        text: b.favoriteQuotes!,
                        bookTitle: b.title,
                        author: b.author
                      }))
                    ]}
                    onAdd={() => setEditingQuote('new')}
                    onEdit={(quote) => setEditingQuote(quote)}
                  />
                </PageTransition>
              } />

              <Route path="/first-lines" element={
                <PageTransition>
                  <FirstLinesList 
                    lines={[
                      ...firstLines,
                      ...books.filter(b => b.firstLine).map(b => ({
                        id: `book-firstline-${b.id}`,
                        text: b.firstLine!,
                        bookTitle: b.title
                      }))
                    ]}
                    onAdd={() => setEditingFirstLine('new')}
                    onEdit={(line) => setEditingFirstLine(line)}
                  />
                </PageTransition>
              } />

              <Route path="/series" element={
                <PageTransition>
                  <header className="mb-10">
                    <h2 className="text-4xl font-black text-slate-900 tracking-tight">Series Tracker</h2>
                    <p className="text-slate-500 font-medium text-lg mt-1">Conquer worlds, one book at a time.</p>
                  </header>
                  <SeriesTracker 
                    series={series}
                    onAdd={() => setEditingSeries('new')}
                    onEdit={(s) => setEditingSeries(s)}
                    onDelete={handleDeleteSeries}
                    onUpdateProgress={(id, delta) => setSeries(series.map(s => s.id === id ? { ...s, booksRead: Math.max(0, Math.min(s.totalBooks, s.booksRead + delta)) } : s))}
                    onSelectAuthor={(author) => navigate(`/series/author/${encodeURIComponent(author)}`)}
                  />
                </PageTransition>
              } />

              <Route path="/series/author/:author" element={<SeriesAuthorPage series={series} books={books} />} />

              <Route path="/monthly" element={
                <PageTransition>
                   <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                      <h2 className="text-4xl font-black text-slate-900 tracking-tight">Monthly Stats</h2>
                      <p className="text-slate-500 font-medium text-lg mt-1">Review your reading progress.</p>
                    </div>
                    <div className="relative group">
                      <select 
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(e.target.value)}
                        className="appearance-none bg-white border border-slate-100 px-6 py-4 rounded-2xl font-black uppercase tracking-widest text-xs shadow-sm hover:border-cyan-200 transition-all cursor-pointer pr-12 w-full md:w-56"
                      >
                        {uniqueMonths.map(m => (
                          <option key={m} value={m}>
                            {new Date(m).toLocaleString('default', { month: 'long', year: 'numeric' })}
                          </option>
                        ))}
                      </select>
                      <ChevronRight size={16} className="absolute right-5 top-1/2 -translate-y-1/2 rotate-90 text-slate-400 pointer-events-none" />
                    </div>
                  </header>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                     <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center">
                      <span className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Books Logged</span>
                      <span className="text-7xl font-black text-cyan-600">
                        {books.filter(b => b.month === selectedMonth).length}
                      </span>
                      <span className="text-xs font-bold text-slate-500 mt-2 uppercase">Total for {new Date(selectedMonth).toLocaleString('default', { month: 'long' })}</span>
                    </div>
                    <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center">
                      <span className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Average Rating</span>
                      <span className="text-7xl font-black text-amber-500">
                        {(() => {
                          const monthBooks = books.filter(b => b.month === selectedMonth);
                          if (monthBooks.length === 0) return '0.0';
                          const avg = monthBooks.reduce((acc, b) => acc + b.rating, 0) / monthBooks.length;
                          return avg.toFixed(1);
                        })()}
                      </span>
                      <span className="text-xs font-bold text-slate-500 mt-2 uppercase tracking-tighter">Stars given</span>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm relative overflow-hidden">
                    <h3 className="font-black text-xl mb-8 flex items-center gap-2">
                       Books From {new Date(selectedMonth).toLocaleString('default', { month: 'long' })}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {books.filter(b => b.month === selectedMonth).map(b => (
                        <div key={b.id} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100/50 hover:bg-white hover:shadow-md transition-all group">
                           <div className="flex items-center gap-4">
                             <div className="w-10 h-14 rounded-lg shadow-sm relative overflow-hidden" style={{ backgroundColor: b.coverColor }}>
                               <div className="absolute inset-0 bg-linear-to-tr from-black/20 via-transparent to-white/30 pointer-events-none opacity-60" />
                               <div className="absolute top-0 left-1/4 w-1/3 h-full bg-linear-to-r from-transparent via-white/40 to-transparent pointer-events-none mix-blend-overlay" />
                             </div>
                             <div>
                               <p className="font-black text-cyan-600 uppercase tracking-tight text-base group-hover:text-cyan-700 transition-colors leading-none">{b.author}</p>
                               <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{b.title}</p>
                             </div>
                           </div>
                           <div className="flex text-yellow-400">
                               {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={10} className={i < b.rating ? 'fill-current' : 'text-slate-200'} />)}
                           </div>
                        </div>
                      ))}
                      {books.filter(b => b.month === selectedMonth).length === 0 && (
                        <p className="col-span-full text-center py-10 text-slate-300 font-medium italic">No books logged for this month.</p>
                      )}
                    </div>
                  </div>
                </PageTransition>
              } />

              <Route path="/not-doing" element={
                <PageTransition>
                   <div className="max-w-xl mx-auto">
                    <NotDoingList 
                      items={notDoing}
                      onAdd={(text) => setNotDoing([...notDoing, { id: Math.random().toString(), text, completed: false }])}
                      onToggle={(id) => setNotDoing(notDoing.map(i => i.id === id ? { ...i, completed: !i.completed } : i))}
                      onDelete={(id) => setNotDoing(notDoing.filter(i => i.id !== id))}
                    />
                  </div>
                </PageTransition>
              } />
            </Routes>
          </AnimatePresence>
        </main>

        {/* --- MODALS --- */}
        {editingBook && (
          <BookForm 
            book={editingBook === 'new' ? null : editingBook}
            onSave={handleSaveBook}
            onDelete={handleDeleteBook}
            onClose={() => setEditingBook(null)}
          />
        )}
        {editingQuote && (
          <QuoteForm 
            quote={editingQuote === 'new' ? null : editingQuote}
            onSave={(text, bookTitle, author, id) => {
              if (id) {
                setQuotes(quotes.map(q => q.id === id ? { ...q, text, bookTitle, author } : q));
              } else {
                setQuotes([...quotes, { id: Math.random().toString(), text, bookTitle, author }]);
              }
              setEditingQuote(null);
            }}
            onDelete={(id) => {
              setQuotes(quotes.filter(q => q.id !== id));
              setEditingQuote(null);
            }}
            onClose={() => setEditingQuote(null)}
          />
        )}
        {editingFirstLine && (
          <FirstLineForm 
            line={editingFirstLine === 'new' ? null : editingFirstLine}
            onSave={(text, bookTitle, id) => {
              if (id) {
                setFirstLines(firstLines.map(l => l.id === id ? { ...l, text, bookTitle } : l));
              } else {
                setFirstLines([...firstLines, { id: Math.random().toString(), text, bookTitle }]);
              }
              setEditingFirstLine(null);
            }}
            onDelete={(id) => {
              setFirstLines(firstLines.filter(l => l.id !== id));
              setEditingFirstLine(null);
            }}
            onClose={() => setEditingFirstLine(null)}
          />
        )}
        {editingSeries && (
          <SeriesForm 
            series={editingSeries === 'new' ? null : editingSeries}
            onSave={(title, totalBooks, id) => {
              if (id) {
                setSeries(series.map(s => s.id === id ? { ...s, title, totalBooks } : s));
              } else {
                setSeries([...series, { id: Math.random().toString(), title, author: 'New Author', totalBooks, booksRead: 0 }]);
              }
              setEditingSeries(null);
            }}
            onDelete={(id) => {
              setSeries(series.filter(s => s.id !== id));
              setEditingSeries(null);
            }}
            onClose={() => setEditingSeries(null)}
          />
        )}
      </div>
  );
}

function SeriesAuthorPage({ series, books }: { series: Series[], books: Book[] }) {
  const { author } = useParams<{ author: string }>();
  const decodedAuthor = decodeURIComponent(author || '');
  
  const authorSeries = series.filter(s => s.author === decodedAuthor);
  const authorBooks = books.filter(b => b.author === decodedAuthor);

  return (
    <PageTransition>
      <header className="mb-10">
        <Link to="/series" className="text-xs font-black text-cyan-600 uppercase tracking-widest hover:underline flex items-center gap-2 mb-4">
           ← Back to All Series
        </Link>
        <h2 className="text-4xl font-black text-slate-900 tracking-tight">{decodedAuthor}</h2>
        <p className="text-slate-500 font-medium text-lg mt-1">Exploration of works and series tracks.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="font-black text-sm uppercase tracking-widest text-slate-400">Tracked Series</h3>
          {authorSeries.map(s => (
             <div key={s.id} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                <h4 className="font-black text-xl text-slate-900 mb-2">{s.title}</h4>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
                   {s.booksRead} / {s.totalBooks} Completed
                </p>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-600" style={{ width: `${(s.booksRead / s.totalBooks) * 100}%` }} />
                </div>
             </div>
          ))}
        </div>

        <div className="space-y-6">
          <h3 className="font-black text-sm uppercase tracking-widest text-slate-400">Logged Books</h3>
          <div className="space-y-4">
            {authorBooks.map(b => (
              <div key={b.id} className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center gap-4">
                 <div className="w-12 h-16 rounded shadow-sm relative overflow-hidden" style={{ backgroundColor: b.coverColor }}>
                    <div className="absolute inset-0 bg-linear-to-tr from-black/20 via-transparent to-white/30 pointer-events-none opacity-60" />
                    <div className="absolute top-0 left-1/4 w-1/3 h-full bg-linear-to-r from-transparent via-white/40 to-transparent pointer-events-none mix-blend-overlay" />
                 </div>
                 <div>
                    <p className="font-black text-slate-900 uppercase tracking-tight">{b.title}</p>
                    <p className="text-xs text-cyan-600 font-bold uppercase">{b.status}</p>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
