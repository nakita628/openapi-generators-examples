import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnableEnhancedMonitoringInputSchema, EnhancedMonitoringOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202EnableEnhancedMonitoringRouter = t.router({
  postXAmzTargetKinesis20131202EnableEnhancedMonitoring: t.procedure
    .input(Schema.toStandardSchemaV1(EnableEnhancedMonitoringInputSchema))
    .output(Schema.toStandardSchemaV1(EnhancedMonitoringOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
