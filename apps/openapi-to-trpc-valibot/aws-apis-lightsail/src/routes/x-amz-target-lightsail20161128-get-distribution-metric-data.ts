import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetDistributionMetricDataRequestSchema,
  GetDistributionMetricDataResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetDistributionMetricDataRouter = t.router({
  postXAmzTargetLightsail20161128GetDistributionMetricData: t.procedure
    .input(GetDistributionMetricDataRequestSchema)
    .output(GetDistributionMetricDataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
