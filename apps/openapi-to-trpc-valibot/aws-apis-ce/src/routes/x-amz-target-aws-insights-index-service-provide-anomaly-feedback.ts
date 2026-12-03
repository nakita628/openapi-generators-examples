import { initTRPC, TRPCError } from '@trpc/server'
import {
  ProvideAnomalyFeedbackRequestSchema,
  ProvideAnomalyFeedbackResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedbackRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedback: t.procedure
    .input(ProvideAnomalyFeedbackRequestSchema)
    .output(ProvideAnomalyFeedbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
