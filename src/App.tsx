import { useState } from 'react'
import { useBooks, useBook } from './hooks/useBooks'
import BookList from './components/BookList'
import BookDetail from './components/BookDetail'
import './App.css'

export default function App() {
  const [selectedBookId, setSelectedBookId] = useState<number | null>(null)
  const { books } = useBooks()
  const { book } = useBook(selectedBookId)

  const handleBookClick = (bookId: number) => {
    setSelectedBookId(bookId)
  }

  const handleBackToList = () => {
    setSelectedBookId(null)
  }

  return (
    <div className="app">
      <main className="app-main">
        {selectedBookId ? (
          <BookDetail
            book={book}
            onBack={handleBackToList}
          />
        ) : (
          <BookList
            books={books}
            onBookClick={handleBookClick}
          />
        )}
      </main>
    </div>
  )
}
