import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MetricsEndpointsSchema, MetricsSchema } from '../components'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetrics: t.procedure.output(Schema.toStandardSchemaV1(MetricsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMetricsEndpoints: t.procedure
    .output(Schema.toStandardSchemaV1(MetricsEndpointsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
