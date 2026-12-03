import { initTRPC, TRPCError } from '@trpc/server'
import { QueryForecastRequestSchema, QueryForecastResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastRuntimeQueryForecastRouter = t.router({
  postXAmzTargetAmazonForecastRuntimeQueryForecast: t.procedure
    .input(QueryForecastRequestSchema)
    .output(QueryForecastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
