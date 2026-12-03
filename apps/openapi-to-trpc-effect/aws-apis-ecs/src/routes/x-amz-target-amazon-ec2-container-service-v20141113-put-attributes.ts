import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutAttributesRequestSchema, PutAttributesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113PutAttributesRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113PutAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(PutAttributesRequestSchema))
    .output(Schema.toStandardSchemaV1(PutAttributesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
