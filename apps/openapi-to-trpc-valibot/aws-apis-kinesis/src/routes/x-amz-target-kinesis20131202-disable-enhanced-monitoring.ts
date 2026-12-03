import { initTRPC, TRPCError } from '@trpc/server'
import { DisableEnhancedMonitoringInputSchema, EnhancedMonitoringOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202DisableEnhancedMonitoringRouter = t.router({
  postXAmzTargetKinesis20131202DisableEnhancedMonitoring: t.procedure
    .input(DisableEnhancedMonitoringInputSchema)
    .output(EnhancedMonitoringOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
