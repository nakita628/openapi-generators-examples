import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetDownloadUrlForLayerRequestSchema,
  GetDownloadUrlForLayerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921GetDownloadUrlForLayerRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921GetDownloadUrlForLayer: t.procedure
    .input(Schema.toStandardSchemaV1(GetDownloadUrlForLayerRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDownloadUrlForLayerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
