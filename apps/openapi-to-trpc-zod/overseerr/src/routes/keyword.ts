import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { KeywordSchema } from '../components'

const t = initTRPC.create()

export const keywordRouter = t.router({
  getKeywordKeywordId: t.procedure
    .input(z.object({ keywordId: z.number().meta({ examples: [1] }) }))
    .output(KeywordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
