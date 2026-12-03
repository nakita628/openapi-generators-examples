import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HealthSchema, MetricSchema, MetricsListSchema } from '../components'

const t = initTRPC.create()

export const systemRouter = t.router({
  getSystemHealth: t.procedure.output(HealthSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemMetrics: t.procedure.output(MetricsListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemMetricsMetricId: t.procedure
    .input(z.object({ 'metric-id': z.string() }))
    .output(MetricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
