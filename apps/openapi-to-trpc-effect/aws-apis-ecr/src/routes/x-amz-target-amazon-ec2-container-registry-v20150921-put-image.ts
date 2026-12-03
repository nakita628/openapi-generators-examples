import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutImageRequestSchema, PutImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921PutImageRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImage: t.procedure
    .input(Schema.toStandardSchemaV1(PutImageRequestSchema))
    .output(Schema.toStandardSchemaV1(PutImageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
