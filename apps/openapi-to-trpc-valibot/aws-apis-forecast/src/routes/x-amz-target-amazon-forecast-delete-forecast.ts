import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteForecastRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeleteForecastRouter = t.router({
  postXAmzTargetAmazonForecastDeleteForecast: t.procedure
    .input(DeleteForecastRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
