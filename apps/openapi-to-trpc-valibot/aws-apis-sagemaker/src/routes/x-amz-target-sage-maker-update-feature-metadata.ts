import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateFeatureMetadataRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateFeatureMetadataRouter = t.router({
  postXAmzTargetSageMakerUpdateFeatureMetadata: t.procedure
    .input(UpdateFeatureMetadataRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
