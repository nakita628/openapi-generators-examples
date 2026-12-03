import { initTRPC, TRPCError } from '@trpc/server'
import {
  DetectTargetedSentimentRequestSchema,
  DetectTargetedSentimentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DetectTargetedSentimentRouter = t.router({
  postXAmzTargetComprehend20171127DetectTargetedSentiment: t.procedure
    .input(DetectTargetedSentimentRequestSchema)
    .output(DetectTargetedSentimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
