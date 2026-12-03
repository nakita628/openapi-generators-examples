import { initTRPC, TRPCError } from '@trpc/server'
import { DetectSentimentRequestSchema, DetectSentimentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DetectSentimentRouter = t.router({
  postXAmzTargetComprehend20171127DetectSentiment: t.procedure
    .input(DetectSentimentRequestSchema)
    .output(DetectSentimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
