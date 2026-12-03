import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteResourceTreeRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeleteResourceTreeRouter = t.router({
  postXAmzTargetAmazonForecastDeleteResourceTree: t.procedure
    .input(DeleteResourceTreeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
