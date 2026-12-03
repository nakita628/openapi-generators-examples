import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateAnomalyMonitorRequestSchema,
  UpdateAnomalyMonitorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitorRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitor: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAnomalyMonitorRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateAnomalyMonitorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
