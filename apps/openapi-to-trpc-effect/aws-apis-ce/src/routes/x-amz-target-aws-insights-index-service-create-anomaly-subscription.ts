import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateAnomalySubscriptionRequestSchema,
  CreateAnomalySubscriptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceCreateAnomalySubscriptionRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceCreateAnomalySubscription: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAnomalySubscriptionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAnomalySubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
