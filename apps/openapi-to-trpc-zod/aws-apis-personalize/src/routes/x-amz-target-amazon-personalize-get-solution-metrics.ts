import { initTRPC, TRPCError } from '@trpc/server'
import { GetSolutionMetricsRequestSchema, GetSolutionMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeGetSolutionMetricsRouter = t.router({
  postXAmzTargetAmazonPersonalizeGetSolutionMetrics: t.procedure
    .input(GetSolutionMetricsRequestSchema)
    .output(GetSolutionMetricsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
