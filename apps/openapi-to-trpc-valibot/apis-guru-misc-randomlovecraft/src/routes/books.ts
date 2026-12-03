import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BookSchema, SentenceSchema } from '../components'

const t = initTRPC.create()

export const booksRouter = t.router({
  getBooks: t.procedure.output(v.partial(v.object({ data: v.array(BookSchema) }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBooksIdSentences: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 1),
      }),
    )
    .output(v.partial(v.object({ data: v.array(SentenceSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
