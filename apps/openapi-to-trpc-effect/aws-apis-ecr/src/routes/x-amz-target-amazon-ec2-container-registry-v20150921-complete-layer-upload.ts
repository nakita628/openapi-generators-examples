import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CompleteLayerUploadRequestSchema, CompleteLayerUploadResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921CompleteLayerUploadRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921CompleteLayerUpload: t.procedure
    .input(Schema.toStandardSchemaV1(CompleteLayerUploadRequestSchema))
    .output(Schema.toStandardSchemaV1(CompleteLayerUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
