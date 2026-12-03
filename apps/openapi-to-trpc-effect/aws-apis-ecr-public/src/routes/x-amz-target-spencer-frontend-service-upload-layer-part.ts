import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UploadLayerPartRequestSchema, UploadLayerPartResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceUploadLayerPartRouter = t.router({
  postXAmzTargetSpencerFrontendServiceUploadLayerPart: t.procedure
    .input(Schema.toStandardSchemaV1(UploadLayerPartRequestSchema))
    .output(Schema.toStandardSchemaV1(UploadLayerPartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
