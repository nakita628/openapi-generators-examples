import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetAnomalySubscriptionsRequestSchema,
  GetAnomalySubscriptionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptionsRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(GetAnomalySubscriptionsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAnomalySubscriptionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
