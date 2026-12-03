import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateAnomalySubscriptionRequestSchema,
  UpdateAnomalySubscriptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscriptionRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscription: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAnomalySubscriptionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateAnomalySubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
