import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MetricsSummarySchema } from '../components'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetrics: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(MetricsSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
