import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InitiateLayerUploadRequestSchema, InitiateLayerUploadResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921InitiateLayerUploadRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921InitiateLayerUpload: t.procedure
    .input(Schema.toStandardSchemaV1(InitiateLayerUploadRequestSchema))
    .output(Schema.toStandardSchemaV1(InitiateLayerUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
