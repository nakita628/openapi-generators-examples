import { initTRPC } from '@trpc/server'
import { booksRouter } from './books'
import { sentencesRouter } from './sentences'

const t = initTRPC.create()

export const appRouter = t.router({ books: booksRouter, sentences: sentencesRouter })
