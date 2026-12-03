import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisableEnhancedMonitoringInputSchema, EnhancedMonitoringOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202DisableEnhancedMonitoringRouter = t.router({
  postXAmzTargetKinesis20131202DisableEnhancedMonitoring: t.procedure
    .input(Schema.toStandardSchemaV1(DisableEnhancedMonitoringInputSchema))
    .output(Schema.toStandardSchemaV1(EnhancedMonitoringOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
