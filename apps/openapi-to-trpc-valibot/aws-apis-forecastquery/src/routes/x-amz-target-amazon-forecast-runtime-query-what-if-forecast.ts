import { initTRPC, TRPCError } from '@trpc/server'
import { QueryWhatIfForecastRequestSchema, QueryWhatIfForecastResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastRuntimeQueryWhatIfForecastRouter = t.router({
  postXAmzTargetAmazonForecastRuntimeQueryWhatIfForecast: t.procedure
    .input(QueryWhatIfForecastRequestSchema)
    .output(QueryWhatIfForecastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
