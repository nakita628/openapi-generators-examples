import { initTRPC, TRPCError } from '@trpc/server'
import { EnableEnhancedMonitoringInputSchema, EnhancedMonitoringOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202EnableEnhancedMonitoringRouter = t.router({
  postXAmzTargetKinesis20131202EnableEnhancedMonitoring: t.procedure
    .input(EnableEnhancedMonitoringInputSchema)
    .output(EnhancedMonitoringOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
