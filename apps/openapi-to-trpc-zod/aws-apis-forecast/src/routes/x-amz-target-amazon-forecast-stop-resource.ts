import { initTRPC, TRPCError } from '@trpc/server'
import { StopResourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastStopResourceRouter = t.router({
  postXAmzTargetAmazonForecastStopResource: t.procedure
    .input(StopResourceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
