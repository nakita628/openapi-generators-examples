import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { HealthSchema, MetricSchema, MetricsListSchema } from '../components'

const t = initTRPC.create()

export const systemRouter = t.router({
  getSystemHealth: t.procedure.output(Schema.toStandardSchemaV1(HealthSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemMetrics: t.procedure.output(Schema.toStandardSchemaV1(MetricsListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemMetricsMetricId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'metric-id': Schema.String })))
    .output(Schema.toStandardSchemaV1(MetricSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
