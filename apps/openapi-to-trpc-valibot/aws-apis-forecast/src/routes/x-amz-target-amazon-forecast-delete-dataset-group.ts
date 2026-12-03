import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDatasetGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeleteDatasetGroupRouter = t.router({
  postXAmzTargetAmazonForecastDeleteDatasetGroup: t.procedure
    .input(DeleteDatasetGroupRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
