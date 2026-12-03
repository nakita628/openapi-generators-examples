import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113TagResourceRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113TagResource: t.procedure
    .input(Schema.toStandardSchemaV1(TagResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(TagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
