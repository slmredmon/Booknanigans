/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Book {
  id: string;
  title: string;
  author: string;
  rating: number;
  review: string;
  coverColor: string;
  status: 'reading' | 'finished' | 'wishlist' | 'dnf';
  startDate?: string;
  endDate?: string;
  month?: string; // Format: "YYYY-MM"
  seriesId?: string;
  firstLine?: string;
  favoriteQuotes?: string;
  genre?: string;
  characters?: string;
  whoShouldRead?: string;
}

export interface Quote {
  id: string;
  text: string;
  bookTitle?: string;
  author?: string;
}

export interface FirstLine {
  id: string;
  text: string;
  bookTitle: string;
}

export interface Series {
  id: string;
  title: string;
  author: string;
  totalBooks: number;
  booksRead: number;
}

export interface NotDoingItem {
  id: string;
  text: string;
  completed: boolean;
}
