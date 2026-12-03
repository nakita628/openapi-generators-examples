import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateAnomalyMonitorRequestSchema,
  CreateAnomalyMonitorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitorRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitor: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAnomalyMonitorRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAnomalyMonitorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
