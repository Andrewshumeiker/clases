import { promises as fs } from "fs"
import type { IBook, IBookUpdate } from "../interfaces/book.interface.ts"
import { fileURLToPath } from "url"
import { dirname, join } from "path"

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const filePath = join(__dirname, "../models/book.json")


export const getBooks = async (): Promise<IBook[]> => {
  const data = await fs.readFile(filePath, "utf-8")
  console.log('filePath', filePath)
  return JSON.parse(data) as IBook[]
}

export const getBookById = async (id: string): Promise<IBook | null> => {
  const books = await getBooks()
  return books.find((book) => book.id === id) || null
}

export const addBook = async (book: Omit<IBook, "id">): Promise<IBook> => {
  const books: IBook[] = JSON.parse(await fs.readFile(filePath, "utf-8"))

  const lastId = books.length > 0 ? parseInt(books[books.length - 1]?.id?? "0",10) : 0

  const newBook: IBook = {
    id: String(lastId + 1), 
    ...book,
  }

  books.push(newBook)
  await fs.writeFile(filePath, JSON.stringify(books, null, 2), "utf-8")

  return newBook
}

export const deleteBook = async (id: string): Promise<boolean> => {
  const books = await getBooks()
  const filtered = books.filter((book) => book.id !== id)

  if (filtered.length === books.length) {
    return false
  }

  await fs.writeFile(filePath, JSON.stringify(filtered, null, 2), "utf-8")
  return true
}
export const updateBook = async (
  id: string,
  data: Partial<IBook>
): Promise<IBook | null> => {
  const books: IBook[] = JSON.parse(await fs.readFile(filePath, "utf-8"))

  const index = books.findIndex(b => b.id === id)
  if (index === -1) return null
  const existing = books[index]
  if (!existing) return null

  const updatedBook: IBook = {
    id: existing.id,
    author: data.author ?? existing.author,
    name: data.name ?? existing.name,
    owner: data.owner ?? existing.owner
  }

  books[index] = updatedBook
  await fs.writeFile(filePath, JSON.stringify(books, null, 2), "utf-8")

  return updatedBook
}


