import { initTRPC, TRPCError } from '@trpc/server'
import { SubmitFeedbackRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceSubmitFeedbackRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceSubmitFeedback: t.procedure
    .input(SubmitFeedbackRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
