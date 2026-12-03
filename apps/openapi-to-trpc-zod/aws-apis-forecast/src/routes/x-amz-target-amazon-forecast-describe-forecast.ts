import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeForecastRequestSchema, DescribeForecastResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribeForecastRouter = t.router({
  postXAmzTargetAmazonForecastDescribeForecast: t.procedure
    .input(DescribeForecastRequestSchema)
    .output(DescribeForecastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
