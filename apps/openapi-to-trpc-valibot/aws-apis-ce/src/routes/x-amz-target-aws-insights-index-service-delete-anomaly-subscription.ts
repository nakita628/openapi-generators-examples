import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteAnomalySubscriptionRequestSchema,
  DeleteAnomalySubscriptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscriptionRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscription: t.procedure
    .input(DeleteAnomalySubscriptionRequestSchema)
    .output(DeleteAnomalySubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
