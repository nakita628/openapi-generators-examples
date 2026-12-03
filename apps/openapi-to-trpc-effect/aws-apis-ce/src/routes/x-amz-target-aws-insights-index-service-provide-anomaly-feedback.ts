import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ProvideAnomalyFeedbackRequestSchema,
  ProvideAnomalyFeedbackResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedbackRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedback: t.procedure
    .input(Schema.toStandardSchemaV1(ProvideAnomalyFeedbackRequestSchema))
    .output(Schema.toStandardSchemaV1(ProvideAnomalyFeedbackResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
