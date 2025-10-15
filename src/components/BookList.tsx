import { Book } from '../types/Book';
import defaultCover from '../assets/default-book-cover.png';
import './BookList.css';

interface BookListProps {
  books: Book[];
  onBookClick: (bookId: number) => void;
}

export default function BookList({ books, onBookClick }: BookListProps) {
  return (
    <div className="book-list">
      <div className="books-grid">
        {books.map((book) => (
          <div key={book.id} className="book-card">
            <div className="book-cover">
              <img src={defaultCover} alt={book.title} />
            </div>

            <div className="book-info">
              <h3>{book.title}</h3>              
              <div className="book-meta">
                {book.genre && (
                  <span className="book-tag">{book.genre}</span>
                )}
                {book.publishedYear && (
                  <span className="book-tag year">{book.publishedYear}</span>
                )}
              </div>
              
              {book.description && (
                <p className="book-description">{book.description}</p>
              )}
              
              <div className="book-action">
                <button 
                  className="read-button"
                  onClick={() => onBookClick(book.id)}
                >
                  Voir plus
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
