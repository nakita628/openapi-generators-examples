import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SubmitFeedbackRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceSubmitFeedbackRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceSubmitFeedback: t.procedure
    .input(Schema.toStandardSchemaV1(SubmitFeedbackRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
