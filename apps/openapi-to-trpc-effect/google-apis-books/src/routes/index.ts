import { initTRPC } from '@trpc/server'
import { booksRouter } from './books'

const t = initTRPC.create()

export const appRouter = t.router({ books: booksRouter })
