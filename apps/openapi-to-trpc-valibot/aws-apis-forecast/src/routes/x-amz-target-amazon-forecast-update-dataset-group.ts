import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDatasetGroupRequestSchema, UpdateDatasetGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastUpdateDatasetGroupRouter = t.router({
  postXAmzTargetAmazonForecastUpdateDatasetGroup: t.procedure
    .input(UpdateDatasetGroupRequestSchema)
    .output(UpdateDatasetGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
