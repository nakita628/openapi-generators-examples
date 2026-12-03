import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteWhatIfForecastRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeleteWhatIfForecastRouter = t.router({
  postXAmzTargetAmazonForecastDeleteWhatIfForecast: t.procedure
    .input(DeleteWhatIfForecastRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
