import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CompleteLayerUploadRequestSchema, CompleteLayerUploadResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceCompleteLayerUploadRouter = t.router({
  postXAmzTargetSpencerFrontendServiceCompleteLayerUpload: t.procedure
    .input(Schema.toStandardSchemaV1(CompleteLayerUploadRequestSchema))
    .output(Schema.toStandardSchemaV1(CompleteLayerUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
