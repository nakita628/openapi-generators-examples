import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const feedbackRouter = t.router({
  getFeedbackFeedbackId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ feedback_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
