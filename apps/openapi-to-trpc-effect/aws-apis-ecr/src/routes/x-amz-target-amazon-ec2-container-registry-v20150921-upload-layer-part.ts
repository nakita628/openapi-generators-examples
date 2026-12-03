import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UploadLayerPartRequestSchema, UploadLayerPartResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921UploadLayerPartRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921UploadLayerPart: t.procedure
    .input(Schema.toStandardSchemaV1(UploadLayerPartRequestSchema))
    .output(Schema.toStandardSchemaV1(UploadLayerPartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
