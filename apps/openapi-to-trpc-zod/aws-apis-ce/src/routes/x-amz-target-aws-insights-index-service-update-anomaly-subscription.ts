import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateAnomalySubscriptionRequestSchema,
  UpdateAnomalySubscriptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscriptionRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscription: t.procedure
    .input(UpdateAnomalySubscriptionRequestSchema)
    .output(UpdateAnomalySubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
