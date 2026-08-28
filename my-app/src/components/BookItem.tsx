import type { Book } from '../types/Book'
import styles from './BookItem.module.css'

type BookItemProps = {
  book: Book
  onRemoveBook: (id: string) => Promise<void>
  onToggleBookStatus: (book: Book) => Promise<void>
  isRemoving: boolean
  isUpdating: boolean
}

const BookItem = ({
  book,
  onRemoveBook,
  onToggleBookStatus,
  isRemoving,
  isUpdating,
}: BookItemProps) => {
  const isRead = book.status === 'Lido'

  return (
    <article className={styles.item}>
      <div className={styles.content}>
        <button
          className={styles.toggle}
          type="button"
          role="switch"
          aria-checked={isRead}
          aria-label={`Marcar “${book.title}” como ${
            isRead ? 'não lido' : 'lido'
          }`}
          onClick={() => void onToggleBookStatus(book)}
          disabled={isUpdating || isRemoving}
        >
          <span
            className={`${styles.toggleTrack} ${
              isRead ? styles.toggleTrackActive : ''
            }`}
            aria-hidden="true"
          >
            <span className={styles.toggleThumb} />
          </span>
          <span>{isUpdating ? 'Atualizando...' : book.status}</span>
        </button>

      <h3>{book.title}</h3>
      <p>por {book.author}</p>
      </div>

      <button
        className={styles.removeButton}
        type="button"
        onClick={() => void onRemoveBook(book._id)}
        disabled={isRemoving || isUpdating}
        aria-label={`Remover ${book.title} do catálogo`}
      >
        {isRemoving ? 'Removendo...' : 'Remover'}
      </button>
    </article>
  )
}

export default BookItem
