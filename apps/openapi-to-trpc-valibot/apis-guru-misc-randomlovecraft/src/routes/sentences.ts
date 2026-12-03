import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SentenceSchema } from '../components'

const t = initTRPC.create()

export const sentencesRouter = t.router({
  getSentences: t.procedure
    .input(v.object({ limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 1) }))
    .output(v.partial(v.object({ data: v.array(SentenceSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSentencesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: SentenceSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
