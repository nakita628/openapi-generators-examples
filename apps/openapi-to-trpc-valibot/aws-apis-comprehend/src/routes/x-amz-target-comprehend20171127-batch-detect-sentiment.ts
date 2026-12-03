import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchDetectSentimentRequestSchema,
  BatchDetectSentimentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127BatchDetectSentimentRouter = t.router({
  postXAmzTargetComprehend20171127BatchDetectSentiment: t.procedure
    .input(BatchDetectSentimentRequestSchema)
    .output(BatchDetectSentimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
