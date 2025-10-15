import { Book } from '../types/Book';
import './BookDetail.css';
import defaultCover from '../assets/default-book-cover.png';

interface BookDetailProps {
  book: Book | null;
  onBack: () => void;
}

export default function BookDetail({ book, onBack }: BookDetailProps) {
  if (!book) {
    return (
      <div className="book-detail">
        <button className="back-button" onClick={onBack}>
          ← Retour à la liste
        </button>
        <div className="no-book">Livre non trouvé</div>
      </div>
    );
  }

  return (
    <div className="book-detail">
      <button className="back-button" onClick={onBack}>
        ← Retour à la liste
      </button>
      
      <div className="book-detail-content">
        <img src={defaultCover} alt={book.title} />
        <div className="book-detail-body">
          <h1 className="book-author">{book.title}</h1>
          <p className="book-author">{book.author}</p>
          
          <div className="book-info">
            {book.publishedYear && (
              <div className="info-card">
                <div className="info-card-label">Année</div>
                <div className="info-card-value">{book.publishedYear}</div>
              </div>
            )}
            
            {book.genre && (
              <div className="info-card">
                <div className="info-card-label">Genre</div>
                <div className="info-card-value">{book.genre}</div>
              </div>
            )}
            
            {book.isbn && (
              <div className="info-card">
                <div className="info-card-label">ISBN</div>
                <div className="info-card-value">{book.isbn}</div>
              </div>
            )}
          </div>
          
          {book.description && (
            <div className="book-description">
              <h3>Description</h3>
              <p>{book.description}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

