import { initTRPC, TRPCError } from '@trpc/server'
import { InitiateLayerUploadRequestSchema, InitiateLayerUploadResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceInitiateLayerUploadRouter = t.router({
  postXAmzTargetSpencerFrontendServiceInitiateLayerUpload: t.procedure
    .input(InitiateLayerUploadRequestSchema)
    .output(InitiateLayerUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
