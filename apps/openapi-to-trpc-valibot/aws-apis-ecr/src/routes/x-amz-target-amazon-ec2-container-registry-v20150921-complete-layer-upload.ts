import { initTRPC, TRPCError } from '@trpc/server'
import { CompleteLayerUploadRequestSchema, CompleteLayerUploadResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921CompleteLayerUploadRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921CompleteLayerUpload: t.procedure
    .input(CompleteLayerUploadRequestSchema)
    .output(CompleteLayerUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
