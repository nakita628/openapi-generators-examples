import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { KeywordSchema } from '../components'

const t = initTRPC.create()

export const keywordRouter = t.router({
  getKeywordKeywordId: t.procedure
    .input(v.object({ keywordId: v.pipe(v.number(), v.metadata({ examples: [1] })) }))
    .output(KeywordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
