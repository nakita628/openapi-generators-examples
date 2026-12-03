import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetInstanceMetricDataRequestSchema,
  GetInstanceMetricDataResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetInstanceMetricDataRouter = t.router({
  postXAmzTargetLightsail20161128GetInstanceMetricData: t.procedure
    .input(GetInstanceMetricDataRequestSchema)
    .output(GetInstanceMetricDataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
