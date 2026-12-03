import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAttributesRequestSchema, DeleteAttributesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DeleteAttributesRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAttributesRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteAttributesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
