import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateAnomalyMonitorRequestSchema,
  UpdateAnomalyMonitorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitorRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitor: t.procedure
    .input(UpdateAnomalyMonitorRequestSchema)
    .output(UpdateAnomalyMonitorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
