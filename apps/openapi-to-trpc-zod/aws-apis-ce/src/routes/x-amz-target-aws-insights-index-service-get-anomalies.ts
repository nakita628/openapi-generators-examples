import { initTRPC, TRPCError } from '@trpc/server'
import { GetAnomaliesRequestSchema, GetAnomaliesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetAnomaliesRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetAnomalies: t.procedure
    .input(GetAnomaliesRequestSchema)
    .output(GetAnomaliesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
