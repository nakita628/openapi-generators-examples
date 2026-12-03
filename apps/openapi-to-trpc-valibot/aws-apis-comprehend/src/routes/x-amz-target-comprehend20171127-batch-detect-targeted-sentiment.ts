import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchDetectTargetedSentimentRequestSchema,
  BatchDetectTargetedSentimentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127BatchDetectTargetedSentimentRouter = t.router({
  postXAmzTargetComprehend20171127BatchDetectTargetedSentiment: t.procedure
    .input(BatchDetectTargetedSentimentRequestSchema)
    .output(BatchDetectTargetedSentimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
