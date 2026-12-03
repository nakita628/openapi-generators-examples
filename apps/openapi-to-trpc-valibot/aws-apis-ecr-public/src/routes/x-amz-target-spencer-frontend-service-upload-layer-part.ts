import { initTRPC, TRPCError } from '@trpc/server'
import { UploadLayerPartRequestSchema, UploadLayerPartResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceUploadLayerPartRouter = t.router({
  postXAmzTargetSpencerFrontendServiceUploadLayerPart: t.procedure
    .input(UploadLayerPartRequestSchema)
    .output(UploadLayerPartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
