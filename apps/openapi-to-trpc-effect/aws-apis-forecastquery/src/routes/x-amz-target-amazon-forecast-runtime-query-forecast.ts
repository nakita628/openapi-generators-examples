import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { QueryForecastRequestSchema, QueryForecastResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastRuntimeQueryForecastRouter = t.router({
  postXAmzTargetAmazonForecastRuntimeQueryForecast: t.procedure
    .input(Schema.toStandardSchemaV1(QueryForecastRequestSchema))
    .output(Schema.toStandardSchemaV1(QueryForecastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
