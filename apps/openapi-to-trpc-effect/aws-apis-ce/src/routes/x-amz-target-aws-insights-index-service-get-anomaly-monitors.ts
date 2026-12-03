import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAnomalyMonitorsRequestSchema, GetAnomalyMonitorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetAnomalyMonitorsRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetAnomalyMonitors: t.procedure
    .input(Schema.toStandardSchemaV1(GetAnomalyMonitorsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAnomalyMonitorsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
