import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BookSchema, SentenceSchema } from '../components'

const t = initTRPC.create()

export const booksRouter = t.router({
  getBooks: t.procedure
    .output(z.object({ data: z.array(BookSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksIdSentences: t.procedure
    .input(z.object({ id: z.string(), limit: z.int().max(100).default(1).exactOptional() }))
    .output(z.object({ data: z.array(SentenceSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
