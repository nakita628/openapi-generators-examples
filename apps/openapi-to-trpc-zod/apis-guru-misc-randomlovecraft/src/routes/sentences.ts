import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SentenceSchema } from '../components'

const t = initTRPC.create()

export const sentencesRouter = t.router({
  getSentences: t.procedure
    .input(z.object({ limit: z.int().max(100).default(1).exactOptional() }))
    .output(z.object({ data: z.array(SentenceSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSentencesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: SentenceSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
