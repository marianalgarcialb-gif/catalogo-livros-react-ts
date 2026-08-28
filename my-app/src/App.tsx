import { useEffect, useState } from 'react'
import axios from 'axios'
import BookForm from './components/BookForm'
import BookList from './components/BookList'
import {
  createBook,
  deleteBook,
  listBooks,
  updateBookStatus,
} from './services/booksApi'
import type { Book, BookStatus, NewBook } from './types/Book'
import './App.css'

const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 404) {
      return 'O endereço da API não foi encontrado ou expirou. Verifique a URL do CrudCrud.'
    }

    return 'Não foi possível acessar a API. Tente novamente em instantes.'
  }

  if (error instanceof Error) return error.message

  return 'Ocorreu um erro inesperado.'
}

function App() {
  const [books, setBooks] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [removingBookId, setRemovingBookId] = useState<string | null>(null)
  const [updatingBookId, setUpdatingBookId] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    const loadBooks = async () => {
      try {
        setErrorMessage('')
        const data = await listBooks()
        setBooks(data)
      } catch (error) {
        setErrorMessage(getErrorMessage(error))
      } finally {
        setIsLoading(false)
      }
    }

    void loadBooks()
  }, [])

  const handleAddBook = async (newBook: NewBook) => {
    try {
      setIsSubmitting(true)
      setErrorMessage('')
      setSuccessMessage('')

      const addedBook = await createBook(newBook)

      setBooks((currentBooks) => [...currentBooks, addedBook])
      setSuccessMessage(`O livro “${addedBook.title}” foi adicionado.`)

      return true
    } catch (error) {
      setErrorMessage(getErrorMessage(error))
      return false
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleRemoveBook = async (id: string) => {
    try {
      setRemovingBookId(id)
      setErrorMessage('')
      setSuccessMessage('')

      await deleteBook(id)

      setBooks((currentBooks) =>
        currentBooks.filter((book) => book._id !== id),
      )
      setSuccessMessage('O livro foi removido do catálogo.')
    } catch (error) {
      setErrorMessage(getErrorMessage(error))
    } finally {
      setRemovingBookId(null)
    }
  }

  const handleToggleBookStatus = async (book: Book) => {
    const newStatus: BookStatus =
      book.status === 'Lido' ? 'Não lido' : 'Lido'

    const updatedBook: Book = {
      ...book,
      status: newStatus,
    }

    try {
      setUpdatingBookId(book._id)
      setErrorMessage('')
      setSuccessMessage('')

      const savedBook = await updateBookStatus(updatedBook)

      setBooks((currentBooks) =>
        currentBooks.map((currentBook) =>
          currentBook._id === savedBook._id ? savedBook : currentBook,
        ),
      )
      setSuccessMessage(`O status de “${savedBook.title}” foi atualizado.`)
    } catch (error) {
      setErrorMessage(getErrorMessage(error))
    } finally {
      setUpdatingBookId(null)
    }
  }

  return (
    <main className="app">
      <header className="app__header">
        <p className="app__label">Minha estante</p>
        <h1>Catálogo de Livros</h1>
        <p>
          Organize suas leituras e acompanhe quais livros já foram concluídos.
        </p>
      </header>

      <div className="app__feedback" aria-live="polite">
        {errorMessage && (
          <p className="app__message app__message--error" role="alert">
            {errorMessage}
          </p>
        )}

        {successMessage && (
          <p className="app__message app__message--success">
            {successMessage}
          </p>
        )}
      </div>

      <BookForm onAddBook={handleAddBook} isSubmitting={isSubmitting} />

      <BookList
        books={books}
        isLoading={isLoading}
        removingBookId={removingBookId}
        updatingBookId={updatingBookId}
        onRemoveBook={handleRemoveBook}
        onToggleBookStatus={handleToggleBookStatus}
      />
    </main>
  )
}

export default App
