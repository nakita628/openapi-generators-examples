import { initTRPC, TRPCError } from '@trpc/server'
import { CreateForecastRequestSchema, CreateForecastResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreateForecastRouter = t.router({
  postXAmzTargetAmazonForecastCreateForecast: t.procedure
    .input(CreateForecastRequestSchema)
    .output(CreateForecastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
