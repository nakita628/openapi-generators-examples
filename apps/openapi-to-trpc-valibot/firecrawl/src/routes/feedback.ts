import { initTRPC, TRPCError } from '@trpc/server'
import { EndpointFeedbackRequestSchema, FeedbackResponseSchema } from '../components'

const t = initTRPC.create()

export const feedbackRouter = t.router({
  postFeedback: t.procedure
    .input(EndpointFeedbackRequestSchema)
    .output(FeedbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
