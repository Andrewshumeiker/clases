import { type Request, type Response } from 'express'
import { handleHttp } from '../utils/error.handler.ts'
import { 
  getBooks as getBooksService,
  getBookById,
  addBook,
  deleteBook,
  updateBook
} from '../services/book.service.ts'
import { IBook } from '../interfaces/book.interface.ts'

const getBooks = async (req: Request, res: Response) => {  
  try {
    const response = await getBooksService()
    res.status(200).json(response)
  } catch (err) {
    handleHttp(res, 'ERROR_GET_BOOKS', 500, err)
  }
}

const getBook = async (req: Request, res: Response) => {  
  try {
    const { id } = req.params
    if (!id) {
  return res.status(400).json({ message: "Missing id parameter" })
}
    const book = await getBookById(id)
    if (!book) return res.status(404).json({ message: 'Book not found' })
    res.status(200).json(book)
  } catch (err) {
    handleHttp(res, 'ERROR_GET_BOOK', 500, err)
  }
}

const createBook = async (req: Request, res: Response) => {  
  try {
    const { author, name, owner } = req.body as {
      author?: string
      name?: string
      owner?: string
    }

    if (!author || !name || !owner) {
      return res.status(400).json({ message: 'Missing required fields' })
    }

    const newBook = await addBook({ author, name, owner }) // sin id
    res.status(201).json(newBook)
  } catch (err) {
    handleHttp(res, 'ERROR_CREATE_BOOK', 500, err)
  }
}


const updateBooks = async (req: Request, res: Response) => {  
  try {
    const { id } = req.params
    if (!id) {
      return res.status(400).json({ message: "Missing id parameter" })
    }

    const updated = await updateBook(id, req.body)
    if (!updated) return res.status(404).json({ message: "Book not found" })

    res.status(200).json(updated)
  } catch (err) {
    handleHttp(res, 'ERROR_UPDATE_BOOK', 500, err)
  }
}


const deleteBooks = async (req: Request, res: Response) => {  
  try {
    const { id } = req.params
    if (!id) {
  return res.status(400).json({ message: "Missing id parameter" })
}
    const deleted = await deleteBook(id)
    if (!deleted) return res.status(404).json({ message: 'Book not found' })
    res.status(200).json({ message: 'Book deleted successfully' })
  } catch (err) {
    handleHttp(res, 'ERROR_DELETE_BOOK', 500, err)
  }
}

export { getBook, getBooks, deleteBooks, createBook, updateBooks }
