import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { QueryWhatIfForecastRequestSchema, QueryWhatIfForecastResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastRuntimeQueryWhatIfForecastRouter = t.router({
  postXAmzTargetAmazonForecastRuntimeQueryWhatIfForecast: t.procedure
    .input(Schema.toStandardSchemaV1(QueryWhatIfForecastRequestSchema))
    .output(Schema.toStandardSchemaV1(QueryWhatIfForecastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
