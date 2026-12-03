import { initTRPC, TRPCError } from '@trpc/server'
import { GetCostAndUsageRequestSchema, GetCostAndUsageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetCostAndUsageRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetCostAndUsage: t.procedure
    .input(GetCostAndUsageRequestSchema)
    .output(GetCostAndUsageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
