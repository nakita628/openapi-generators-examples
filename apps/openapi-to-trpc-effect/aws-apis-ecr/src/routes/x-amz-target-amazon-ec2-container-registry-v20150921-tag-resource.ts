import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921TagResourceRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921TagResource: t.procedure
    .input(Schema.toStandardSchemaV1(TagResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(TagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
