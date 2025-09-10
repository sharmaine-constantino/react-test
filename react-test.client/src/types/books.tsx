// Type definitions for Book-related data structures

export interface Book {
  id: string;
  title: string;
  author: string;
/*  publishedDate?: string;
  isbn?: string;
  description?: string;
  coverImageUrl?: string;
  genre?: string;
  pages?: number;*/
}

export type BookList = Book[];