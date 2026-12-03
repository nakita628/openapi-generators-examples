import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteAnomalyMonitorRequestSchema,
  DeleteAnomalyMonitorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitorRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitor: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAnomalyMonitorRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteAnomalyMonitorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
