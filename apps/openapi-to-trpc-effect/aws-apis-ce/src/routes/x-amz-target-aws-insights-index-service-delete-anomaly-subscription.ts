import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteAnomalySubscriptionRequestSchema,
  DeleteAnomalySubscriptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscriptionRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscription: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAnomalySubscriptionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteAnomalySubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
