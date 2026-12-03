import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EndpointFeedbackRequestSchema, FeedbackResponseSchema } from '../components'

const t = initTRPC.create()

export const feedbackRouter = t.router({
  postFeedback: t.procedure
    .input(Schema.toStandardSchemaV1(EndpointFeedbackRequestSchema))
    .output(Schema.toStandardSchemaV1(FeedbackResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
