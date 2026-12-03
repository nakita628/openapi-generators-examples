import { initTRPC, TRPCError } from '@trpc/server'
import { GetCostEstimateRequestSchema, GetCostEstimateResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetCostEstimateRouter = t.router({
  postXAmzTargetLightsail20161128GetCostEstimate: t.procedure
    .input(GetCostEstimateRequestSchema)
    .output(GetCostEstimateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
