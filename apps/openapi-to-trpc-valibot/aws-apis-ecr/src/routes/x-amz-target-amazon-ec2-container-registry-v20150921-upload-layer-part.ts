import { initTRPC, TRPCError } from '@trpc/server'
import { UploadLayerPartRequestSchema, UploadLayerPartResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921UploadLayerPartRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921UploadLayerPart: t.procedure
    .input(UploadLayerPartRequestSchema)
    .output(UploadLayerPartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
