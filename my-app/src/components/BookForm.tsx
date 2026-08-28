import { useState, type ChangeEvent, type FormEvent } from 'react'
import type { NewBook } from '../types/Book'
import styles from './BookForm.module.css'

type BookFormProps = {
  onAddBook: (book: NewBook) => Promise<boolean>
  isSubmitting: boolean
}

type BookFormState = Omit<NewBook, 'status'>

const INITIAL_FORM_STATE: BookFormState = {
  title: '',
  author: '',
}

const BookForm = ({ onAddBook, isSubmitting }: BookFormProps) => {
  const [formData, setFormData] = useState<BookFormState>(INITIAL_FORM_STATE)

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))
  }


  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const title = formData.title.trim()
    const author = formData.author.trim()

    if (!title || !author) return

    const wasAdded = await onAddBook({
      title,
      author,
      status: 'Não lido',
    })

    if (wasAdded) {
      setFormData(INITIAL_FORM_STATE)
    }
  }

  return (
    <section className={styles.card} aria-labelledby="book-form-title">
      <div className={styles.heading}>
        <p>Nova leitura</p>
        <h2 id="book-form-title">Adicionar livro</h2>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label htmlFor="title">Título</label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Ex.: A hora da estrela"
            value={formData.title}
            onChange={handleInputChange}
            disabled={isSubmitting}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="author">Autor</label>
          <input
            id="author"
            name="author"
            type="text"
            placeholder="Ex.: Clarice Lispector"
            value={formData.author}
            onChange={handleInputChange}
            disabled={isSubmitting}
            required
          />
        </div>

        <button className={styles.button} type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Adicionando...' : 'Adicionar livro'}
        </button>
      </form>
    </section>
  )
}

export default BookForm
