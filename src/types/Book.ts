export interface Book {
  id: number;
  title: string;
  author: string;
  description?: string;
  publishedYear?: number;
  isbn?: string;
  genre?: string;
  coverUrl?: string;
}
