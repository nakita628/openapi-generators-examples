import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchDeleteImageRequestSchema, BatchDeleteImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921BatchDeleteImageRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchDeleteImage: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteImageRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchDeleteImageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
