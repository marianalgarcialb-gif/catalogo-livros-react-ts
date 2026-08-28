import axios from 'axios'
import type { Book, NewBook } from '../types/Book'

const API_URL =
  'https://crudcrud.com/api/85689763fb124ec481585d189687ca42/catalogo'

export const listBooks = async () => {
  const response = await axios.get<Book[]>(API_URL)
  return response.data
}

export const createBook = async (book: NewBook) => {
  const response = await axios.post<Book>(API_URL, book)
  return response.data
}

export const updateBookStatus = async (book: Book) => {
  const { _id, ...bookWithoutId } = book

  await axios.put(`${API_URL}/${_id}`, bookWithoutId)

  return book
}

export const deleteBook = async (id: string) => {
  await axios.delete(`${API_URL}/${id}`)
}
