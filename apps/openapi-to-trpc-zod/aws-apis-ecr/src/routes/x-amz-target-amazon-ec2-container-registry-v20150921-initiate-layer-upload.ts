import { initTRPC, TRPCError } from '@trpc/server'
import { InitiateLayerUploadRequestSchema, InitiateLayerUploadResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921InitiateLayerUploadRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921InitiateLayerUpload: t.procedure
    .input(InitiateLayerUploadRequestSchema)
    .output(InitiateLayerUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
