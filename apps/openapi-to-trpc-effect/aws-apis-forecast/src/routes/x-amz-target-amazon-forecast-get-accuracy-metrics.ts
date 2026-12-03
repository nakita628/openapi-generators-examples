import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAccuracyMetricsRequestSchema, GetAccuracyMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastGetAccuracyMetricsRouter = t.router({
  postXAmzTargetAmazonForecastGetAccuracyMetrics: t.procedure
    .input(Schema.toStandardSchemaV1(GetAccuracyMetricsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAccuracyMetricsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
