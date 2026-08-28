export type BookStatus = 'Lido' | 'Não lido'

export type Book = {
  _id: string
  title: string
  author: string
  status: BookStatus
}

export type NewBook = Omit<Book, '_id'>
