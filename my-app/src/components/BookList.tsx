import type { Book } from '../types/Book'
import BookItem from './BookItem'
import styles from './BookList.module.css'

type BookListProps = {
  books: Book[]
  isLoading: boolean
  removingBookId: string | null
  updatingBookId: string | null
  onRemoveBook: (id: string) => Promise<void>
  onToggleBookStatus: (book: Book) => Promise<void>
}

const BookList = ({
  books,
  isLoading,
  removingBookId,
  updatingBookId,
  onRemoveBook,
  onToggleBookStatus,
}: BookListProps) => {
  if (isLoading) {
    return (
      <p className={styles.state} role="status">
        Carregando livros...
      </p>
    )
  }

  if (books.length === 0) {
    return (
      <p className={styles.state}>
        Nenhum livro foi cadastrado. Adicione a primeira leitura à sua estante.
      </p>
    )
  }

  return (
    <section className={styles.section} aria-labelledby="book-list-title">
      <div className={styles.heading}>
        <div>
          <p>Acervo</p>
          <h2 id="book-list-title">Livros cadastrados</h2>
        </div>

        <span className={styles.counter}>
          {books.length} {books.length === 1 ? 'livro' : 'livros'}
        </span>
      </div>

      <div className={styles.list}>
        {books.map((book) => (
          <BookItem
            key={book._id}
            book={book}
            onRemoveBook={onRemoveBook}
            onToggleBookStatus={onToggleBookStatus}
            isRemoving={removingBookId === book._id}
            isUpdating={updatingBookId === book._id}
          />
        ))}
      </div>
    </section>
  )
}

export default BookList
